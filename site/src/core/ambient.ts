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

/** Save-Data, or a connection Chrome rates 2g or 3g. Chrome rates any link with a long round trip (about 270 ms or
    more) 3g however fast it downloads, so this is common on ordinary broadband far from the host. */
function slowLink() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!conn && (conn.saveData === true || /2g|3g/.test(conn.effectiveType ?? ""));
}

/**
 * On a slow link every screen gets the phone cut of a reel (its <source media> entries, about a third of the bytes)
 * instead of the full one. load() re-runs source selection before anything is fetched (preload is still none).
 */
function useSmallCut(v: HTMLVideoElement) {
  const sources = Array.from(v.querySelectorAll("source"));
  if (!sources.some((s) => s.media)) return;
  sources.forEach((s) => (s.media ? s.removeAttribute("media") : s.remove()));
  v.load();
}

/**
 * Videos play only while on screen, and not at all under reduced motion (the poster stays).
 *
 * Heavy videos opt into [data-defer] and carry their poster as data-poster, so the first page load fetches nothing
 * for them, not even the still. Once the page has loaded and gone idle, the file starts buffering one screen before
 * the video arrives. A visitor who gets there sooner still gets it: it loads and plays as it comes on screen, like the
 * rest. A slow connection never means poster only: it gets the small cut, which plays while it downloads.
 *
 * Autoplay can be refused (iOS Low Power Mode): then the first tap or key press starts what is on screen.
 */
export function observeVideos(root: ParentNode) {
  const videos = Array.from(root.querySelectorAll<HTMLVideoElement>("video[data-autoplay]"));
  if (!videos.length) return () => {};
  const deferred = videos.filter((v) => v.hasAttribute("data-defer"));
  const eager = videos.filter((v) => !v.hasAttribute("data-defer"));
  const showPoster = (v: HTMLVideoElement) => {
    if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster;
  };
  if (slowLink()) deferred.forEach(useSmallCut);

  let io: IntersectionObserver | null = null;
  let near: IntersectionObserver | null = null;
  let cancelled = false;
  const reduced = reducedMotion();

  const onScreen = new Set<HTMLVideoElement>();
  /* Videos already asked to load or play. Not v.preload: Chrome can report "metadata" there whatever was set, and a
     load() on a video that is starting aborts its play() for good while it stays on screen. */
  const started = new WeakSet<HTMLVideoElement>();
  const gestures = ["pointerdown", "touchend", "keydown"] as const;
  let waitingForGesture = false;
  const retry = () => {
    waitingForGesture = false;
    gestures.forEach((g) => window.removeEventListener(g, retry, true));
    onScreen.forEach((v) => v.paused && v.play().catch(() => {}));
  };
  const play = (v: HTMLVideoElement, again = true): Promise<void> =>
    v.play().catch((err: unknown) => {
      const name = (err as DOMException)?.name;
      if (cancelled || !onScreen.has(v)) return;
      /* Interrupted (a pause or load landed first) while it is still on screen: one more try next frame */
      if (name === "AbortError" && again) return void requestAnimationFrame(() => onScreen.has(v) && v.paused && play(v, false));
      if (name !== "NotAllowedError" || waitingForGesture) return;
      waitingForGesture = true;
      gestures.forEach((g) => window.addEventListener(g, retry, { capture: true, passive: true }));
    });

  if (reduced) eager.forEach((v) => (v.controls = true));
  else {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            onScreen.add(v);
            started.add(v);
            showPoster(v);
            v.preload = "auto";
            play(v);
          } else {
            onScreen.delete(v);
            v.pause();
          }
        }
      },
      { rootMargin: "200px 0px" },
    );
    videos.forEach((v) => io!.observe(v));
  }

  const startDeferred = () => {
    if (cancelled || !deferred.length) return;
    if (reduced) {
      deferred.forEach((v) => {
        showPoster(v);
        v.controls = true;
      });
      return;
    }
    near = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const v = e.target as HTMLVideoElement;
          near!.unobserve(v);
          if (started.has(v)) continue; // the play observer got there first; load() would reset it
          started.add(v);
          showPoster(v);
          v.preload = "auto";
          v.load();
        }
      },
      { rootMargin: "100% 0px" },
    );
    deferred.forEach((v) => near!.observe(v));
  };
  const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(startDeferred, { timeout: 1500 }) : setTimeout(startDeferred, 200));
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });

  return () => {
    cancelled = true;
    window.removeEventListener("load", idle);
    gestures.forEach((g) => window.removeEventListener(g, retry, true));
    io?.disconnect();
    near?.disconnect();
  };
}
