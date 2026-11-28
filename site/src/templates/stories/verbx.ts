import type { Project } from "../../content";
import { bento, type Tile } from "./kit";

/**
 * VerbX from the Ivish translation app presentation, no words of its own: the hand-held hero, then the core
 * experience board cut at its own gaps (avatar flow, voice and emotion, camera, phrasebook), then the interaction
 * board (Ask Ivish and phrasebook views, chat and calls). One piece per row so the board's notes stay readable.
 */

const SLUG = "verbx";
const t = (f: string, alt: string, bg = "#ffffff"): Tile => ({ f: `${SLUG}/${f}`, alt, fit: "cover", bg });

export function story(base: string, _p: Project) {
  const deck = bento(
    base,
    [
      { cells: [t("t-hero", "A hand holding the VerbX home screen on black: Hi Dexter, continue learning Japanese", "#000000")] },
      { cells: [t("t-design-1", "Designing the core product experience: quick translate, create your avatar and quick phrases, then the avatar flow")] },
      { cells: [t("t-design-2", "The mic answers while VerbX listens, and detected emotions shape how a translation is delivered")] },
      { cells: [t("t-design-3", "Camera translation: a warning sign on a cliff path read and translated between English and Hindi")] },
      { cells: [t("t-design-4", "Your phrasebook: trip folders, search, and a France trip phrasebook")] },
      { cells: [t("t-anim-1", "A pull-down from home opens Ivish AI, and phrasebooks switch between card and list views")] },
      { cells: [t("t-anim-2", "Chat translated into each person's language, and a live call with two-way voice translation")] },
    ],
    "bx--last",
  );
  return `<div class="story story--${SLUG} story--deck" data-story="${SLUG}">${deck}</div>`;
}
