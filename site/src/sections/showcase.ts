import { ScrollTrigger, gsap, reducedMotion } from "../core/motion";

/**
 * Show case: as the section rises into view, the window opens from a framed card to full bleed while "Show" and
 * "case" part to either side, riding the window's edges. The scroll drives it but the page never pins: the opening
 * runs from the moment the window's centre line enters the screen until it reaches the middle, so it lands just as
 * the section fills the screen and the page keeps its own pace. With reduced motion the stylesheet shows the window
 * open and this does nothing.
 */
export function mountShowcase(root: HTMLElement): () => void {
  const section = root.querySelector<HTMLElement>(".sc");
  const stage = section?.querySelector<HTMLElement>("[data-sc-stage]");
  const frame = section?.querySelector<HTMLElement>("[data-sc-frame]");
  if (!section || !stage || !frame || reducedMotion()) return () => {};
  const left = section.querySelector<HTMLElement>("[data-sc-l]");
  const right = section.querySelector<HTMLElement>("[data-sc-r]");

  /* Slow at both ends: the closed card and the two words read first, and the window settles as the section lands */
  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  tl.fromTo(frame, { clipPath: "inset(30% 35% 30% 35% round 12px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }, 0);
  /* The words travel with the window's edges (35% of the width each side), so they never sit over the image */
  if (left) tl.fromTo(left, { x: 0 }, { x: () => -stage.clientWidth * 0.4, duration: 1 }, 0);
  if (right) tl.fromTo(right, { x: 0 }, { x: () => stage.clientWidth * 0.4, duration: 1 }, 0);
  const words = [left, right].filter((w): w is HTMLElement => !!w);
  if (words.length) tl.fromTo(words, { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, 0.6);

  const st = ScrollTrigger.create({
    trigger: stage,
    start: "center bottom",
    end: "center center",
    scrub: true,
    animation: tl,
    invalidateOnRefresh: true,
  });

  return () => {
    st.kill();
    tl.kill();
    gsap.set([frame, ...words], { clearProps: "all" });
  };
}
