import { ScrollTrigger, gsap, reducedMotion } from "../core/motion";

/** The film is 16:9 and the tag chain holds its centre column (35% to 65% of the width) for all but the 2 s ring */
const FILM = 16 / 9;
const SUBJECT = 0.17;

/**
 * Show case: as the section rises into view, the window opens from a framed card to full bleed while "Show" and
 * "case" part to either side, riding the window's edges. The scroll drives it but the page never pins: the opening
 * runs from the moment the window's centre line enters the screen until it reaches the middle, so it lands just as
 * the section fills the screen and the page keeps its own pace.
 *
 * The words stop at the page margins: they travel with the edges until they reach the gutter, then hold there while
 * the window keeps opening under them. Where the open film's tags would run under a parked word (phones, portrait
 * tablets) the words fade out over the last stretch instead. With reduced motion the stylesheet shows the window open
 * and this does nothing.
 */
export function mountShowcase(root: HTMLElement): () => void {
  const section = root.querySelector<HTMLElement>(".sc");
  const stage = section?.querySelector<HTMLElement>("[data-sc-stage]");
  const frame = section?.querySelector<HTMLElement>("[data-sc-frame]");
  if (!section || !stage || !frame || reducedMotion()) return () => {};
  const left = section.querySelector<HTMLElement>("[data-sc-l]");
  const right = section.querySelector<HTMLElement>("[data-sc-r]");
  const words = [left, right].filter((w): w is HTMLElement => !!w);

  /* Slow at both ends: the closed card and the two words read first, and the window settles as the section lands */
  const ease = gsap.parseEase("power2.inOut");
  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  tl.fromTo(frame, { clipPath: "inset(30% 35% 30% 35% round 12px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }, 0);

  /* Measured on every refresh: how far each word may travel before it meets the gutter, and whether it may stay */
  let travel = [0, 0];
  let stay = true;
  /* The section's label carries .page-x, so its computed padding is the page gutter in px (it is display: none) */
  const label = section.querySelector<HTMLElement>(".page-x");
  const measure = () => {
    const w = stage.clientWidth;
    const gutter = label ? parseFloat(getComputedStyle(label).paddingLeft) || 0 : 0;
    /* How far from its own side of the stage the tags' column starts */
    const subjectEdge = w / 2 - SUBJECT * Math.max(w, stage.clientHeight * FILM);
    const s = stage.getBoundingClientRect();
    stay = true;
    travel = words.map((el) => {
      gsap.set(el, { x: 0 });
      const r = el.getBoundingClientRect();
      const room = el === left ? r.left - s.left - gutter : s.right - r.right - gutter;
      const t = Math.max(0, Math.min(room, w * 0.35));
      const inner = (el === left ? r.right - s.left : s.right - r.left) - t;
      if (inner > subjectEdge) stay = false;
      return t;
    });
  };
  const place = () => {
    const p = tl.progress();
    /* The window's edge moves 35% of the width; the words keep its pace until their stop */
    const edge = stage.clientWidth * 0.35 * ease(p);
    words.forEach((el, i) => {
      const x = Math.min(edge, travel[i]);
      const fade = stay ? 1 : 1 - gsap.utils.clamp(0, 1, (p - 0.6) / 0.4);
      gsap.set(el, { x: el === left ? -x : x, opacity: fade });
    });
  };
  tl.eventCallback("onUpdate", place);

  const st = ScrollTrigger.create({
    trigger: stage,
    start: "center bottom",
    end: "center center",
    scrub: true,
    animation: tl,
    invalidateOnRefresh: true,
    onRefresh: () => {
      measure();
      place();
    },
  });
  measure();
  place();

  return () => {
    st.kill();
    tl.kill();
    gsap.set([frame, ...words], { clearProps: "all" });
  };
}
