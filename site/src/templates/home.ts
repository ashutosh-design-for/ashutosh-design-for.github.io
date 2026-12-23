import { INTRO, KINDS, PLAY, PROJECTS, QUOTES, SITE, SKILLS, SOCIALS, WRITING, bySlug, type Project } from "../content";
import { esc, hasVideo, mediaInfo, mediaTag, mediaUrl, pad2, responsive, roll } from "../lib/html";
import { caseCursor } from "../lib/lock";

/** Portraits in the slot between the two lines of the name. One for now (static); raise it to bring the cycle back */
export const PHOTO_COUNT = 1;

/**
 * Work grid: every case study, then a client brand, ten in all (two rows of five). Home keeps its own order, the
 * one it had before /work/ was rearranged on 2026-11-29; the full list's order lives in data/projects.ts.
 */
const HOME = [
  "armortools",
  "smile-share",
  "verbx",
  "platform-design-system",
  "social-content-tool",
  "armoriq-platform",
  "shopstr",
  "impressions-of-japan",
  "papersseum",
  "kuzara-green",
];
export const GRID = HOME.flatMap((s) => bySlug(s) ?? []).slice(0, 10);

/** Show case: the first five case studies in its own order, so reordering the grid leaves it as it was */
const SHOW_ORDER = ["armoriq-platform", "shopstr", "verbx", "platform-design-system", "social-content-tool", "armortools", "smile-share"];
export const SHOWCASE = SHOW_ORDER.flatMap((s) => bySlug(s) ?? []).filter((p) => p.tier === "case").slice(0, 5);

const kinds = (p: Project) => p.kinds.map((k) => KINDS[k]).join(", ");
const href = (base: string, p: Project) => `${base}work/${p.slug}/`;
const ext = `target="_blank" rel="noopener noreferrer"`;

/** A still image sized from media.json. Videos are shown by their poster here; the case pages play them. */
function still(base: string, file: string, alt: string, { sizes = "100vw", eager = false, cls = "" } = {}) {
  const { w, h } = mediaInfo(file);
  return `<img${cls ? ` class="${cls}"` : ""} ${responsive(base, file, sizes, !eager)} width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">`;
}

/** "[ View all ]": the bracketed mono action used across the page */
const action = (href: string, text: string, attrs = "") =>
  `<a class="label act" href="${href}" ${attrs}><span aria-hidden="true">[</span>${roll(text)}<span aria-hidden="true">]</span></a>`;

/**
 * The section head every section after Work uses: what it is (left), the heading from the half column, and its
 * theme in one word (right).
 */
export const head = (id: string, k: string, title: string, x: string) => `
  <header class="hh">
    <p class="label hh__k" data-reveal="scramble">${esc(k)}</p>
    <h2 class="hh__t" id="${id}"><span class="mask"><span class="mask__in" data-reveal="rise">${title}</span></span></h2>
    <p class="label hh__x" data-reveal="scramble">${esc(x)}</p>
  </header>`;

/**
 * Hero, ported from the main site: the name in two lines with a portrait slot before "Rana", the intro
 * below. Every character is a swap target (sections/swap.ts): near the pointer it turns into Instrument
 * Serif italic or Tiny5 in cobalt, then settles back.
 */
function hero(base: string) {
  const [first, last] = SITE.name.split(" ");
  const photos = Array.from(
    { length: PHOTO_COUNT },
    /* Only the first photo loads with the page (it is the likely LCP); the rest load one step ahead of their turn */
    (_, i) => `<img ${i ? "data-src" : "src"}="${base}images/photo-${i + 1}.jpg" alt="" width="600" height="600" decoding="async"${i ? "" : ' class="is-on" fetchpriority="high"'}>`,
  ).join("");
  return `
<section class="hero page-x" data-section="hero" aria-label="Introduction">
  <div class="hero__stage">
    <div class="hero__fit" data-hero-fit>
      <h1 class="hero__name" data-hero-name>
        <span class="sr-only">${esc(SITE.name)}</span>
        <span class="hero__l1" aria-hidden="true"><span class="hero__mask"><span class="hero__word" data-swap data-radius="140">${esc(first)}</span></span></span>
        <span class="hero__slot" aria-hidden="true" data-hero-slot>${photos}</span>
        <span class="hero__l2" aria-hidden="true"><span class="hero__mask"><span class="hero__word" data-swap data-radius="140">${esc(last)}</span></span></span>
      </h1>
    </div>
  </div>
  <div class="hero__foot">
    <p class="hero__intro" data-swap data-swap-rows data-swap-still>${esc(INTRO)}</p>
  </div>
</section>`;
}

/** One cover card of the five-column, bottom-aligned work grid (home Work and the /work/ grid view) */
export const workCard = (base: string, p: Project, i: number) => `
      <li class="hw__card" data-reveal="up" data-delay="${((i % 5) * 0.05).toFixed(2)}">
        <a class="hw__link" href="${href(base, p)}" data-cursor="media" data-cursor-label="${caseCursor(p.slug)}">
          <span class="hw__media" data-flip>${still(base, p.shots[0].file, p.shots[0].alt, { sizes: "(min-width: 768px) 34vw, 50vw" })}</span>
          <span class="hw__cap"><span class="label hw__name">${esc(p.name)}</span><span class="label hw__year">${esc(p.year)}</span><span class="label hw__kinds">${esc(kinds(p))}</span></span>
        </a>
      </li>`;

/**
 * Before and after, in one look: the line on top, then the two panels. Before is the raw agent logs a team
 * starts with (drawn in code, scrolling); after is the real ArmorTools screen I made of the same runs.
 */
const LOG = [
  "14:02:11  run r_8f2a  step 14  tool=linear.list_issues  status=retry",
  '{"turn":3,"tokens_in":5121,"tokens_out":884,"cost":0.42}',
  "WARN  rate limit hit, backing off 26s",
  "14:02:37  run r_8f2a  step 15  tool=github.search  status=ok",
  '{"policy":"default","decision":"allow","matched":null}',
  "14:02:39  run r_8f2a  step 16  tool=http.post  status=error 502",
  "ERROR  upstream closed the connection",
  '{"turn":4,"tokens_in":6203,"tokens_out":1310,"cost":0.57}',
  "14:03:02  run r_8f2a  step 17  tool=fs.write  status=ok",
  "14:03:05  run r_91c0  step 1  tool=slack.post  status=ok",
  '{"policy":"prod-writes","decision":"hold","matched":"rule_7"}',
  "14:03:41  run r_8f2a  step 18  tool=http.post  status=retry",
  "WARN  step exceeded 30s, still waiting",
  "14:04:10  run r_91c0  step 2  tool=linear.create  status=ok",
];

function gap(base: string) {
  const lines = LOG.map((l) => `<span>${esc(l)}</span>`).join("");
  return `
<section class="gp page-x" data-section="problem" aria-labelledby="gp-title">
  <div class="gp__head">
    <h2 class="gp__t" id="gp-title"><span class="mask"><span class="mask__in" data-reveal="rise">From raw data</span></span> <span class="mask"><span class="mask__in" data-reveal="rise" data-delay="0.06"><em>to a screen anyone can read.</em></span></span></h2>
    <p class="gp__sub" data-reveal="up">Fintech, health or AI, the job is the same. Here, raw agent logs became three views a team reads at a glance. I&nbsp;designed them and built them in&nbsp;React.</p>
  </div>
  <div class="gp__pair">
    <figure class="gp__card">
      <div class="gp__frame gp__frame--log tone-ink" aria-hidden="true"><div class="gp__log"><div class="gp__run">${lines}</div><div class="gp__run">${lines}</div></div></div>
      <figcaption class="label">Before</figcaption>
    </figure>
    <figure class="gp__card">
      <div class="gp__frame">${mediaTag(base, "armortools/clip-lenses", "ArmorTools: one agent run read as chat, tree and timeline", { sizes: "(min-width: 768px) 48vw, 100vw" })}</div>
      <figcaption class="label">After</figcaption>
    </figure>
  </div>
</section>`;
}

/** Work [16]: ten covers in a five-column grid, bottom-aligned so each keeps its own shape */
function work(base: string) {
  const cards = GRID.map((p, i) => workCard(base, p, i)).join("");
  return `
<section class="hw page-x" id="work" data-section="work" aria-labelledby="hw-title">
  <header class="hw__head">
    <h2 class="hh__t hw__title" id="hw-title"><span class="mask"><span class="mask__in" data-reveal="rise"><span data-swap data-radius="110">Selected</span> <em data-swap data-radius="110">work</em></span></span><sup class="label hw__count">[${pad2(GRID.length)}]</sup></h2>
    ${action(`${base}work/`, `View all ${PROJECTS.length}`)}
  </header>
  <ol class="hw__grid">${cards}
  </ol>
</section>`;
}

/** What you get: four indexed rows (the skills, said as what a founder gets), each with an image strip */
export function skills(base: string, more = true) {
  const rows = SKILLS.map((s, i) => {
    const imgs = s.tiles
      .map((t, j) => {
        const media = hasVideo(t.file) ? mediaTag(base, t.file, t.alt, { small: true }) : still(base, t.file, t.alt);
        const frame = !t.frame ? "" : t.frame.startsWith("#") ? " sk__img--frame" : ` sk__img--frame sk__img--${t.frame}`;
        const style = t.frame?.startsWith("#") ? ` style="--sk-frame: ${t.frame}"` : "";
        return `<span class="sk__img${frame}"${style} data-reveal="up" data-delay="${(0.1 + j * 0.06).toFixed(2)}">${media}</span>`;
      })
      .join("");
    return `
    <li class="sk__row" data-skill data-reveal="up">
      <div class="sk__info">
        <p class="label sk__n">[${pad2(i + 1)}]</p>
        <h3 class="label sk__name">${esc(s.name)}</h3>
        <div class="sk__foot">
          <p class="label sk__sub">${esc(s.sub)}</p>
        </div>
      </div>
      <div class="sk__pane">
        <div class="sk__imgs">${imgs}</div>
      </div>
    </li>`;
  }).join("");
  return `
<section class="sk page-x" data-section="skills" aria-labelledby="sk-title">
  <header class="hw__head">
    <h2 class="hh__t" id="sk-title"><span class="mask"><span class="mask__in" data-reveal="rise"><span data-swap data-radius="110">What you</span> <em data-swap data-radius="110">get</em></span></span></h2>
    ${more ? action(`${base}about/`, "About me") : ""}
  </header>
  <ol class="sk__rows">${rows}
  </ol>
</section>`;
}

/** The words in [brackets] are wrapped in <em>, set in the same face as the rest (no italic serif on the site) */
const STATEMENT = "Zero to one is where I do my best work. I design the product, [build it myself] with agents in the loop, and leave the [system underneath:] the tokens and rules your team keeps shipping with.";

/** What I do: one statement that fills in word by word as it scrolls past (sections/approach.ts) */
function approach() {
  let accent = false;
  const words = STATEMENT.split(" ")
    .map((raw) => {
      const opens = raw.startsWith("[");
      const closes = raw.includes("]");
      if (opens) accent = true;
      const w = raw.replace(/[[\]]/g, "");
      const html = accent ? `<em class="ap__w">${esc(w)}</em>` : `<span class="ap__w">${esc(w)}</span>`;
      if (closes) accent = false;
      return html;
    })
    .join(" ");
  return `
<section class="ap page-x" data-section="approach" aria-labelledby="ap-title">
  <div class="ap__labels">
    <p class="label" data-reveal="scramble">What I do</p>
  </div>
  <h2 class="sr-only" id="ap-title">What I do</h2>
  <p class="ap__text" data-ap-text>${words}</p>
</section>`;
}

/* The lens reel: a seamless 35s loop of the work wall, made in the Showcase studio and rendered at 2x (2160x2700).
   Phones get a 1080px cut, everyone else 1440px, sharp on a high-density screen. AV1 for Chrome and Firefox, HEVC
   for Safari without AV1 hardware, H.264 for anything older. Every file is faststart, so it plays while it downloads.
   The reel is deferred (core/ambient.ts): nothing here is fetched until the page has loaded and it is a screen away. */
export const REEL = "reel/lens-reel";
/* The tag chain: a seamless 31s loop of project images and photographs on one rigid strip, also from the studio,
   rendered at 4K. Same encode ladder and the same deferred loading: phones get 1280px, everyone else 2560px. */
export const TAG_CHAIN = "reel/tag-chain";
export function reelSources(base: string, key = REEL) {
  const phone = 'media="(max-width: 767px)"';
  const av1 = 'type="video/mp4; codecs=av01.0.08M.08"';
  const hevc = 'type="video/mp4; codecs=hvc1.1.6.L120.90"';
  return [
    `<source ${phone} src="${mediaUrl(base, `${key}-av1`, "mp4", true)}" ${av1}>`,
    `<source ${phone} src="${mediaUrl(base, `${key}-hevc`, "mp4", true)}" ${hevc}>`,
    `<source ${phone} src="${mediaUrl(base, key, "mp4", true)}" type="video/mp4">`,
    `<source src="${mediaUrl(base, `${key}-av1`, "mp4")}" ${av1}>`,
    `<source src="${mediaUrl(base, `${key}-hevc`, "mp4")}" ${hevc}>`,
    `<source src="${mediaUrl(base, key, "mp4")}" type="video/mp4">`,
  ].join("");
}

/** Credits: an ink panel with the sign-off lines beside the lens reel */
function credits(base: string) {
  return `
<section class="cr" data-section="credits" aria-label="Credits">
  <div class="cr__ink tone-ink" data-chrome-tone="ink" data-cr-ink>
    <p class="cr__lines">
      <span>Ash<span class="cr__bar" aria-hidden="true"></span>Product design</span>
      <span>${new Date().getFullYear()}</span>
      <span>Design, frontend, systems</span>
      <span>${esc(SITE.location)}</span>
    </p>
    <div class="cr__foot">
      <p class="label cr__tag">Good design survives real data</p>
      ${action(`${base}about/`, "About me")}
    </div>
  </div>
  <div class="cr__reel tone-ink" data-chrome-tone="ink">
    <video class="cr__vid" width="1440" height="1800" data-poster="${mediaUrl(base, REEL)}" data-poster-sm="${mediaUrl(base, REEL, "jpg", true)}" muted loop playsinline preload="none" data-autoplay data-defer aria-label="A glass lens moves across a wall of my projects and zooms into each one">${reelSources(base)}</video>
  </div>
</section>`;
}

/**
 * What I do and Credits share one stack (sections/approach.ts): What I do sticks, the Credits reel rises over
 * it, the ink panel follows over the gap, then the page scrolls on.
 */
function stack(base: string) {
  return `
<div class="hstk">${approach()}${credits(base)}
<div class="hstk__gap" aria-hidden="true"></div>
</div>`;
}

/**
 * Show case: the tag chain in a window that opens to full bleed as the section scrolls into place, with "Show" and
 * "case" parting along its edges (sections/showcase.ts). The page never pins; the scroll only drives the opening.
 * The window has no link: the loop mixes case studies with photographs, so no single case owns it.
 */
function showcase(base: string) {
  return `
<section class="sc" data-section="showcase" aria-labelledby="sc-title">
  <h2 class="sr-only" id="sc-title">Show case</h2>
  <p class="label sc__mk page-x" aria-hidden="true">Show case</p>
  <div class="sc__stage" data-sc-stage>
    <div class="sc__frame" data-sc-frame data-chrome-skip>
      <video class="sc__vid" width="2560" height="1440" data-poster="${mediaUrl(base, TAG_CHAIN)}" data-poster-sm="${mediaUrl(base, TAG_CHAIN, "jpg", true)}" muted loop playsinline preload="none" data-autoplay data-defer aria-label="Project images and photographs on one strip of square tags, stepping up one at a time, then curling into a ring">${reelSources(base, TAG_CHAIN)}</video>
    </div>
    <p class="sc__word sc__word--l" aria-hidden="true" data-sc-l>Show</p>
    <p class="sc__word sc__word--r" aria-hidden="true" data-sc-r><em>case</em></p>
  </div>
</section>`;
}

/** Writing: the posts as rows, each opening on LinkedIn */
/** Writing: the posts as cards, each with the post's own image (home.css) */
function writing(base: string) {
  const rows = WRITING.map((p, i) => {
    const inner = `${p.image ? `<span class="wr__img"${p.focus ? ` style="--focus:${p.focus}"` : ""}>${still(base, p.image, "")}</span>` : ""}
          <span class="label row__n">[${pad2(i + 1)}]</span>
          <span class="wr__main"><span class="wr__title">${esc(p.title)}</span><span class="wr__note">${esc(p.note)}</span></span>
          <span class="label wr__meta">${p.href ? esc(p.where) : "In draft"}</span>`;
    return `
    <li class="row wr__row${p.href ? "" : " is-draft"}" data-reveal="up" data-delay="${(i * 0.06).toFixed(2)}">${
      p.href ? `<a class="wr__link" href="${p.href}" ${ext} data-cursor="media" data-cursor-label="Read">${inner}</a>` : `<div class="wr__link">${inner}</div>`
    }</li>`;
  }).join("");
  const li = SOCIALS.find((s) => s.label === "LinkedIn");
  return `
<section class="wr page-x" data-section="writing" aria-labelledby="wr-title">${head("wr-title", "How I think", "Notes from <em>the work</em>", "Writing")}
  <ol class="rows wr__list">${rows}
  </ol>
  ${li ? `<div class="wr__more">${action(li.href, "More on LinkedIn", ext)}</div>` : ""}
</section>`;
}

/** Voices: one quote at a time on ink, stepped with Prev and Next (sections/voices.ts) */
function voices(base: string) {
  const initials = (n: string) =>
    n
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2);
  const slides = QUOTES.map(
    (q, i) => `
      <figure class="vc__slide${i ? "" : " is-on"}" data-vc-slide aria-roledescription="slide" aria-label="${i + 1} of ${QUOTES.length}">
        <blockquote class="vc__q"><p>"${esc(q.text)}"</p></blockquote>
        <figcaption class="vc__who">${
          q.photo ? `<span class="vc__face">${still(base, q.photo, "")}</span>` : `<span class="vc__face" aria-hidden="true">${esc(initials(q.name))}</span>`
        }<span class="label vc__name">${esc(q.name)}</span><span class="label vc__role">${esc(q.role)}</span></figcaption>
      </figure>`,
  ).join("");
  return `
<section class="vc tone-ink page-x" data-section="voices" data-chrome-tone="ink" aria-labelledby="vc-title">
  <div class="vc__labels"><p class="label" data-reveal="scramble">Trust</p><p class="label" data-reveal="scramble">Testimonial</p></div>
  <h2 class="vc__title" id="vc-title"><span class="mask"><span class="mask__in" data-reveal="rise">What <em>founders</em> say</span></span></h2>
  <div class="vc__stage" data-vc aria-roledescription="carousel" aria-labelledby="vc-title">
    <div class="vc__track" data-vc-track>${slides}
    </div>
  </div>
  <div class="label vc__nav">
    <button class="vc__btn" type="button" data-vc-prev aria-label="Previous quote">[ ${roll("Prev")} ]</button>
    <span class="vc__count"><span data-vc-n>01</span> / ${pad2(QUOTES.length)}</span>
    <button class="vc__btn" type="button" data-vc-next aria-label="Next quote">[ ${roll("Next")} ]</button>
  </div>
  <span class="vc__bar" aria-hidden="true"><i data-vc-bar></i></span>
</section>`;
}

const TOPICS = ["Product design", "Design system", "Frontend build", "Founding role", "Something else"];

/** Contact: the ask on ink. The form posts to the API's /inquiries route; if that fails it offers a mailto instead (sections/closer.ts). */
export function contact() {
  /* Each field rises in turn, as on the reference; n sets its place in the stagger */
  const rise = (n: number) => `data-reveal="up" data-delay="${(n * 0.08).toFixed(2)}"`;
  let n = 0;
  const field = (label: string, input: string, wide = false) =>
    `<label class="iq__f${wide ? " iq__f--wide" : ""}" ${rise(n++)}><span class="label iq__l">${label}</span>${input}</label>`;
  return `
<section class="iq tone-ink page-x" data-section="contact" data-chrome-tone="ink" aria-labelledby="iq-title">${head("iq-title", "Contact", "What are you <em>building?</em>", "Inquiry")}
  <div class="iq__body">
    <div class="iq__side">
      <p class="label iq__direct">Or write to<br><a href="mailto:${SITE.email}" data-copy-source data-scramble-hover><span data-scramble-text>${esc(SITE.email)}</span></a></p>
    </div>
    <div class="iq__main">
      <p class="iq__lede" data-reveal="lines">Building something new with AI and need a first designer? Tell me what it is and where it's stuck.</p>
      <form class="iq__form" data-inquiry novalidate>
        ${field("Name", `<input class="iq__in" name="name" type="text" autocomplete="name" maxlength="80" placeholder="Jane Smith">`)}
        ${field("Email", `<input class="iq__in" name="email" type="email" autocomplete="email" maxlength="254" required aria-describedby="iq-status" placeholder="jane@acme.ai">`)}
        ${field("Company", `<input class="iq__in" name="company" type="text" autocomplete="organization" maxlength="80" placeholder="Acme AI">`)}
        ${field(
          "Topic",
          `<select class="iq__in iq__select" name="topic"><option value="">Select topic</option>${TOPICS.map((t) => `<option>${esc(t)}</option>`).join("")}</select>`,
        )}
        ${field("Your message", `<textarea class="iq__in iq__area" name="message" rows="3" maxlength="4000" placeholder="What you're building, and where it's stuck"></textarea>`, true)}
        <label class="iq__hp" aria-hidden="true">Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label>
        <div class="iq__actions" ${rise(5)}>
          <button class="label act iq__send" type="submit">[ ${roll("Send")} ]</button>
          ${action(SITE.booking, "Book a call", ext)}
          <button class="label act" type="button" data-copy><span aria-hidden="true">[</span><span data-copy-label>Copy email</span><span aria-hidden="true">]</span></button>
        </div>
        <p class="label iq__fine" id="iq-status" role="status" aria-live="polite" data-inquiry-status ${rise(6)}>Sent from this page. I reply to the email you leave.</p>
      </form>
    </div>
  </div>
</section>`;
}

/** The last look at the work: the playground on the curved ticker (sections/ticker.ts), on ink */
/** Ticker order: the upright posters spread evenly through the wider pieces, so a tall one passes every few tiles */
function stripOrder() {
  const ratio = (p: (typeof PLAY)[number]) => mediaInfo(p.file).w / mediaInfo(p.file).h;
  const tall = PLAY.filter((p) => ratio(p) < 0.85);
  const rest = PLAY.filter((p) => ratio(p) >= 0.85);
  const every = Math.max(1, Math.round(rest.length / Math.max(1, tall.length)));
  const out: (typeof PLAY)[number][] = [];
  rest.forEach((p, i) => {
    if (i % every === 0 && tall.length) out.push(tall.shift()!);
    out.push(p);
  });
  return [...out, ...tall].map((p) => ({ p, r: ratio(p) }));
}

/** Tile height as a share of the tallest: posters full, squares a step down, wide pieces lower and uneven */
const WIDE_STEPS = [0.6, 0.7, 0.54, 0.66, 0.58];
const stripHeight = (r: number, i: number) => (r < 0.85 ? 1 : r < 1.25 ? 0.78 : WIDE_STEPS[(i * 3) % WIDE_STEPS.length]);

export function strip(base: string) {
  const items = stripOrder();
  const tiles = (copy: boolean) =>
    items
      .map(
        ({ p, r }, i) => `
      <li class="tk__item" style="--k:${stripHeight(r, i)}">
        <a class="tk__tile" href="${base}playground/"${copy ? ' tabindex="-1"' : ""} data-cursor="media" data-cursor-label="Playground">
          <span class="tk__media">${mediaTag(base, p.file, p.title, { small: true })}</span>
        </a>
      </li>`,
      )
      .join("");
  return `
<section class="tk tone-ink" data-section="playground" data-chrome-tone="ink" aria-labelledby="tk-title">
  <header class="tk__top page-x">
    <h2 class="label tk__label" id="tk-title">Playground <span class="tk__count">[${PLAY.length}]</span></h2>
    ${action(`${base}playground/`, "Open playground")}
  </header>
  <div class="tk__stage">
    <div class="tk__rail" data-tk-rail>
      <ul class="tk__track">${tiles(false)}
      </ul>
      <ul class="tk__track" aria-hidden="true">${tiles(true)}
      </ul>
    </div>
  </div>
</section>`;
}

/**
 * Home, modelled on vedantjamwal.com (HOME-REBUILD.md): our hero, then Work, Skill(s), What I do and the
 * credits, Show case, Writing, then the ink run of Voices, Contact and the Playground
 * strip into the footer (appended by routes.ts).
 */
export const home = (base: string) =>
  [hero(base), gap(base), work(base), skills(base), stack(base), showcase(base), writing(base), voices(base), contact(), strip(base)].join("");
