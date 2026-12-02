import { localTime, onMinute } from "../sections/clock";
import { reducedMotion } from "./motion";

/** Film grain: one 256px noise tile drawn once, moved in six steps. Never an animated SVG filter. */
export function initGrain() {
  const el = document.querySelector<HTMLElement>(".grain");
  if (!el) return;
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  el.style.backgroundImage = `url(${c.toDataURL("image/png")})`;
}

/** Every [data-clock] shows the time in SITE.timeZone */
export function initClock() {
  const tick = () => {
    const now = localTime();
    document.querySelectorAll<HTMLElement>("[data-clock]").forEach((el) => {
      if (el.textContent !== now) el.textContent = now;
      el.setAttribute("datetime", new Date().toISOString());
    });
  };
  onMinute(tick);
  return tick;
}

/**
 * Videos play only while on screen, and not at all under reduced motion (the poster stays).
 *
 * Heavy videos opt into [data-defer] and carry their poster as data-poster, so the first page load fetches nothing
 * for them, not even the still. Once the page has loaded and gone idle: on Save-Data or a 2g/3g connection they only
 * get the poster; otherwise the file starts buffering one screen before the video arrives and plays like the rest.
 */
export function observeVideos(root: ParentNode) {
  const videos = Array.from(root.querySelectorAll<HTMLVideoElement>("video[data-autoplay]"));
  if (!videos.length) return () => {};
  const deferred = videos.filter((v) => v.hasAttribute("data-defer"));
  const eager = videos.filter((v) => !v.hasAttribute("data-defer"));
  const showPoster = (v: HTMLVideoElement) => {
    if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster;
  };

  let io: IntersectionObserver | null = null;
  let near: IntersectionObserver | null = null;
  let cancelled = false;
  const reduced = reducedMotion();
  if (reduced) eager.forEach((v) => (v.controls = true));
  else {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            showPoster(v);
            v.preload = "auto";
            v.play().catch(() => {});
          } else v.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    eager.forEach((v) => io!.observe(v));
  }

  const startDeferred = () => {
    if (cancelled || !deferred.length) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const frugal = !!conn && (conn.saveData === true || /2g|3g/.test(conn.effectiveType ?? ""));
    if (reduced || frugal) {
      deferred.forEach((v) => {
        showPoster(v);
        if (reduced) v.controls = true;
      });
      return;
    }
    near = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const v = e.target as HTMLVideoElement;
          near!.unobserve(v);
          if (v.preload === "auto") continue; // already started by the play observer; load() would reset it
          showPoster(v);
          v.preload = "auto";
          v.load();
        }
      },
      { rootMargin: "100% 0px" },
    );
    deferred.forEach((v) => {
      near!.observe(v);
      io!.observe(v);
    });
  };
  const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(startDeferred, { timeout: 1500 }) : setTimeout(startDeferred, 200));
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });

  return () => {
    cancelled = true;
    window.removeEventListener("load", idle);
    io?.disconnect();
    near?.disconnect();
  };
}
