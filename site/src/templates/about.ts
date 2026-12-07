import { ABOUT, EXPERIENCE, SITE } from "../content";
import { esc, mediaTag, mediaUrl, pad2, roll } from "../lib/html";
import { REEL, reelSources } from "./home";

/* Not lazy anywhere on this page: clip wipes and the sticky scene hide frames, and Chrome never lazy-loads a hidden image */
const img = (base: string, key: string, alt: string, cls = "") =>
  mediaTag(base, key, alt, { className: cls || undefined }).replace(' loading="lazy"', "");

/** A button sized like body copy, not a label: the ask is the one thing on the page meant to be clicked */
const btn = (href: string, text: string, cls: string, attrs = "") =>
  `<a class="abt-btn ${cls}" href="${href}" ${attrs}>${roll(text)}</a>`;

/** Words wrapped for the scroll fill. The portrait pill is set inline after `pillAfter` words. */
function fillWords(text: string, pill = "", pillAfter = -1) {
  return text
    .split(" ")
    .map((w, i) => `<span class="abt-w">${esc(w)}</span>${i === pillAfter ? ` ${pill}` : ""}`)
    .join(" ");
}

/**
 * About, one sans family, every word at body size or bigger.
 *  1. The AKA line on ink (unchanged).
 *  2. Intro: one sentence at display size, my face set inline as a pill; words fill as it scrolls through.
 *  3. Now / Since 2020: a sticky scene. The day photo wipes to the night photo while the copy swaps from the work
 *     now to where it started. Without motion it is two plain blocks.
 *  4. What a team gets: three full-height cards that stack as they scroll.
 *  5. Where I've worked: a big-type list of roles (no education row: the page positions a working designer).
 *  6. The ask beside the lens reel.
 */
export function about(base: string) {
  const pill = `<span class="abt-pill" data-abt-pill aria-hidden="true">${img(base, "about/riverside", "")}</span>`;
  const cards = ABOUT.gives
    .map(
      (g, i) => `
      <li class="abt-card abt-card--${i + 1}" style="--i:${i}" data-abt-card>
        <div class="abt-card__in">
          <span class="abt-card__n" aria-hidden="true">${pad2(i + 1)}</span>
          <h3 class="abt-card__t">${esc(g.title)}</h3>
          <p class="abt-card__p">${esc(g.body)}</p>
        </div>
      </li>`,
    )
    .join("");
  const rows = EXPERIENCE
    .map(
      (r, i) => `
      <li class="abt-job" data-reveal="up" data-delay="${(i * 0.04).toFixed(2)}">
        <h3 class="abt-job__org">${esc(r.org)}</h3>
        <div class="abt-job__body">
          <p class="abt-job__role">${esc(r.title)}</p>
          <p class="abt-job__note">${esc(r.note)}</p>
        </div>
        <p class="abt-job__when">${esc(r.when)}</p>
      </li>`,
    )
    .join("");

  return `
<article class="about" data-section="about" aria-labelledby="about-title">
  <header class="abt-hero tone-ink page-x" data-chrome-tone="ink">
    <p class="label abt-hero__k" data-reveal="scramble" data-reveal-now>About</p>
    <p class="label abt-hero__x" data-reveal="scramble" data-reveal-now>Info</p>
    <h1 class="abt-hero__t" id="about-title" data-reveal="lines" data-reveal-now data-delay="0.15">${esc(ABOUT.hero)}</h1>
    <p class="label abt-hero__scroll" aria-hidden="true">[ Scroll down ]</p>
  </header>

  <section class="abt-intro abt-x" aria-label="Intro">
    <p class="abt-intro__t" data-abt-fill>${fillWords(ABOUT.intro, pill, 3)}</p>
  </section>

  <section class="abt-dn" data-abt-dn aria-label="Now, and where it started">
    <div class="abt-dn__stage abt-x">
      <div class="abt-dn__txt">
        <div class="abt-dn__item" data-abt-dn-day>
          <h2 class="abt-dn__w">Now</h2>
          <p class="abt-p">${esc(ABOUT.now)}</p>
        </div>
        <div class="abt-dn__item" data-abt-dn-night>
          <h2 class="abt-dn__w">Since 2020</h2>
          <p class="abt-p">${esc(ABOUT.origin)}</p>
        </div>
      </div>
      <div class="abt-dn__media">
        <figure class="abt-dn__ph" data-abt-dn-ph-day>${img(base, "about/day", "Ashutosh working on a laptop at a long table in a bright hall")}</figure>
        <figure class="abt-dn__ph" data-abt-dn-ph-night>${img(base, "about/night", "Ashutosh at his desk at night, the laptop and a lamp the only light")}</figure>
      </div>
    </div>
  </section>

  <section class="abt-gets abt-x" aria-labelledby="abt-gets-title">
    <h2 class="abt-t" id="abt-gets-title" data-reveal="lines">What a team gets</h2>
    <ol class="abt-cards">${cards}
    </ol>
  </section>

  <section class="abt-exp abt-x" aria-labelledby="abt-exp-title">
    <h2 class="abt-t" id="abt-exp-title" data-reveal="lines">Where I've worked</h2>
    <ol class="abt-jobs">${rows}
    </ol>
  </section>

  <section class="abt-ask" aria-labelledby="abt-ask-title">
    <div class="abt-ask__ink tone-ink" data-chrome-tone="ink">
      <h2 class="abt-ask__t" id="abt-ask-title" data-reveal="lines">${esc(ABOUT.ask)}</h2>
      <div class="abt-ask__acts" data-reveal="up" data-delay="0.1">
        ${btn(SITE.booking, "Book a 15 min call", "abt-btn--fill", 'target="_blank" rel="noopener"')}
        ${btn(`mailto:${SITE.email}`, "Write to me", "abt-btn--line")}
      </div>
    </div>
    <div class="abt-ask__reel tone-ink" data-chrome-tone="ink">
      <video class="abt-ask__vid" width="1440" height="1800" data-poster="${mediaUrl(base, REEL)}" data-poster-sm="${mediaUrl(base, REEL, "jpg", true)}" muted loop playsinline preload="none" data-autoplay data-defer aria-label="A glass lens moves across a wall of my projects and zooms into each one">${reelSources(base)}</video>
    </div>
  </section>
</article>`;
}
