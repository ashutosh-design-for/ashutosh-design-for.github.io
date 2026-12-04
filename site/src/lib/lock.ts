/**
 * Password-locked case studies.
 *
 * This is a gate, not encryption. GitHub Pages serves every file publicly and the repo is public, so a determined
 * reader can always reach the images. What the gate does: the locked page ships its facts and this gate in place of
 * the story, so search engines and view-source never see the story, and a visitor needs the password to open it.
 * The password lives here only as its SHA-256 (trimmed, upper-cased), never in plain text.
 */
const LOCKED: Record<string, string> = {
  "armoriq-platform": "ba78a28bde10f8927dc8b457dfc879a3fee7482f9a602662fb06e250bb5f7732",
};

const key = (slug: string) => `case-unlocked:${slug}`;
/* Unlocks made in this tab, for browsers that refuse storage (some private windows) */
const thisTab = new Set<string>();

export const isLocked = (slug: string) => slug in LOCKED;

/** Opened before, in this browser: the story renders straight away */
export function isUnlocked(slug: string) {
  if (thisTab.has(slug)) return true;
  try {
    return localStorage.getItem(key(slug)) === LOCKED[slug];
  } catch {
    return false;
  }
}

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Checks a typed password; on a match the case stays open in this browser */
export async function tryUnlock(slug: string, typed: string) {
  const hash = await sha256(typed.trim().toUpperCase());
  if (hash !== LOCKED[slug]) return false;
  thisTab.add(slug);
  try {
    localStorage.setItem(key(slug), hash);
  } catch {
    thisTab.add(slug); // storage refused: the tab set above keeps it open until the page reloads
  }
  return true;
}

/** The cursor label on a case's cards: a locked case says so before the click */
export const caseCursor = (slug: string) => (isLocked(slug) ? "Locked case" : "Open case");
