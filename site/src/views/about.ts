import { gsap, reducedMotion } from "../core/motion";
import { mountReveals } from "../lib/reveal";
import type { Route } from "../templates/routes";

/**
 * About: the shared reveals plus four scroll-linked moments, all scrubbed so scrolling back plays them backwards.
 *  - Intro: words fill from faint to full; the portrait pill opens from zero width with them.
 *  - Now / Since 2020: the section is tall and its stage sticky (styles/about.css, .is-live). Over the held screen the
 *    night photo wipes up over the day photo and the copy swaps. Short screens and reduced motion keep plain flow.
 *  - Portrait: the photo drifts inside its frame.
 *  - Cards: each card shrinks back and dims as the next one covers it.
 */
function mountScenes(root: HTMLElement): () => void {
  if (reducedMotion()) return () => {};
  const tweens: gsap.core.Animation[] = [];
  const add = (t: gsap.core.Animation) => (tweens.push(t), t);

  const fill = root.querySelector<HTMLElement>("[data-abt-fill]");
  if (fill) {
    const st = { trigger: fill, start: "top 82%", end: "bottom 45%", scrub: true };
    add(gsap.fromTo(fill.querySelectorAll(".abt-w"), { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: st }));
    const pill = fill.querySelector<HTMLElement>("[data-abt-pill]");
    if (pill) add(gsap.fromTo(pill, { width: 0 }, { width: "1.9em", ease: "none", scrollTrigger: { ...st, end: "top 50%" } }));
  }

  const dn = root.querySelector<HTMLElement>("[data-abt-dn]");
  /* The held scene needs room for the copy and the photo together; under 640px tall it stays in flow */
  if (dn && matchMedia("(min-height: 640px)").matches) {
    dn.classList.add("is-live");
    const q = (s: string) => dn.querySelector<HTMLElement>(s);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: dn, start: "top top", end: "bottom bottom", scrub: 0.6 },
    });
    tl.fromTo(q("[data-abt-dn-ph-night]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0.35)
      .fromTo(q("[data-abt-dn-ph-day] img"), { scale: 1 }, { scale: 1.12, duration: 1 }, 0.35)
      .fromTo(q("[data-abt-dn-ph-night] img"), { scale: 1.12 }, { scale: 1, duration: 1 }, 0.35)
      .fromTo(q("[data-abt-dn-day]"), { yPercent: 0, autoAlpha: 1 }, { yPercent: -12, autoAlpha: 0, duration: 0.4 }, 0.4)
      .fromTo(q("[data-abt-dn-night]"), { yPercent: 12, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.4 }, 0.85)
      .to({}, { duration: 0.35 });
    add(tl);
  }

  const plx = root.querySelector<HTMLElement>("[data-abt-plx]");
  const plxImg = plx?.querySelector("img");
  if (plx && plxImg) {
    add(
      gsap.fromTo(
        plxImg,
        { yPercent: -6 },
        { yPercent: 6, ease: "none", scrollTrigger: { trigger: plx, start: "top bottom", end: "bottom top", scrub: true } },
      ),
    );
  }

  /* Sticky cards report where they are stuck, so every trigger is measured from the list, which stays in flow:
     a card's flow top is the heights and gaps of the cards before it. */
  const list = root.querySelector<HTMLElement>(".abt-cards");
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-abt-card]"));
  const flowTop = (j: number) =>
    cards.slice(0, j).reduce((y, c) => y + c.offsetHeight + parseFloat(getComputedStyle(c).marginBottom || "0"), 0);
  const stickTop = (j: number) => parseFloat(getComputedStyle(cards[j]).top || "0");
  if (list)
    cards.slice(0, -1).forEach((card, i) => {
      const inner = card.querySelector<HTMLElement>(".abt-card__in");
      if (!inner) return;
      add(
        gsap.fromTo(
          inner,
          { scale: 1, filter: "brightness(1)" },
          {
            scale: 0.92,
            filter: "brightness(0.6)",
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: () => `top+=${flowTop(i + 1)} bottom`,
              end: () => `top+=${flowTop(i + 1)} top+=${stickTop(i + 1)}`,
              scrub: true,
            },
          },
        ),
      );
    });

  return () => {
    dn?.classList.remove("is-live");
    tweens.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  };
}

export function mount(root: HTMLElement, _route?: Route) {
  const cleanups = [mountReveals(root), mountScenes(root)];
  return () => cleanups.forEach((fn) => fn());
}
