import { MEDIA } from "../content";

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const esc = (value: string) => value.replace(/[&<>"']/g, (c) => ENTITIES[c]);

/** Media lives under public/media and is served at <base>media/ */
export const mediaUrl = (base: string, file: string, ext: "jpg" | "mp4" = "jpg", small = false) =>
  `${base}media/${file}${small ? "-sm" : ""}.${ext}`;

export const mediaInfo = (file: string) => MEDIA[file] ?? { w: 1600, h: 1000 };

export const hasVideo = (file: string) => Boolean(MEDIA[file]?.video);

/**
 * Responsive source attributes for a still: both cuts with their real widths, so the browser fetches the -sm cut
 * on a phone and the full one on a large or high-density screen. sizes="auto" (lazy images, Chrome) uses the laid-out
 * width; other browsers read the fallback, which errs large: quality over bytes on a good connection.
 */
export function responsive(base: string, file: string, fallback = "100vw", lazy = true) {
  const { w, sw } = mediaInfo(file);
  const small = mediaUrl(base, file, "jpg", true);
  const full = mediaUrl(base, file);
  const set = sw && sw < w ? `${small} ${sw}w, ${full} ${w}w` : `${full} ${w}w`;
  return `src="${sw ? small : full}" srcset="${set}" sizes="${lazy ? `auto, ${fallback}` : fallback}"`;
}

/**
 * An image, or a muted looping video with its poster, sized from media.json so nothing shifts on load.
 * Videos carry data-autoplay and are started and paused by the viewport observer, never by the browser.
 */
export function mediaTag(base: string, file: string, alt: string, opts: { small?: boolean; className?: string; eager?: boolean; sizes?: string } = {}) {
  const { w, h } = mediaInfo(file);
  const cls = opts.className ? ` class="${opts.className}"` : "";
  const poster = mediaUrl(base, file, "jpg", opts.small);
  if (hasVideo(file)) {
    return `<video${cls} width="${w}" height="${h}" poster="${poster}" muted loop playsinline preload="none" data-autoplay aria-label="${esc(alt)}"><source src="${mediaUrl(base, file, "mp4")}" type="video/mp4"></video>`;
  }
  return `<img${cls} ${responsive(base, file, opts.sizes, !opts.eager)} width="${w}" height="${h}" alt="${esc(alt)}" ${opts.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * Text that rolls on hover: each letter carries a copy of itself one line below (text-shadow) and, when the
 * enclosing link or button is hovered or focused, the letters lift one line in a short stagger (base.css .roll).
 * The full text sits in an sr-only span so assistive tech reads a word, not letters.
 */
export const roll = (text: string) =>
  `<span class="roll"><span class="sr-only">${esc(text)}</span><span class="roll__w" aria-hidden="true">${Array.from(text)
    .map((c, i) => `<span class="roll__c" style="--i:${i}">${c === " " ? "&nbsp;" : esc(c)}</span>`)
    .join("")}</span></span>`;
