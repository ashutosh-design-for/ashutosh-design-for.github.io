import type { Project } from "../../content";
import { bento, type Tile } from "./kit";

/**
 * Kuzara Green as its brand presentation, no words of its own: the mark over the site, the mark on its grid, colour,
 * type and the posters, closing on the business cards and the site banner side by side. The website on a monitor is
 * the page cover, so it is not repeated here.
 */

const SLUG = "kuzara-green";
const t = (f: string, alt: string, bg = "#eef0ea"): Tile => ({ f: `${SLUG}/${f}`, alt, fit: "cover", bg });

export function story(base: string, _p: Project) {
  const deck = bento(
    base,
    [
      { cells: [t("b-site", "The Kuzara Greens mark over an aerial photograph of a construction site and its crew")] },
      { cells: [t("b-mark", "The K on its construction grid, and the final mark in forest teal on lime")] },
      { cells: [t("b-colour", "Lime green, forest teal and warm sand, beside scaffolding")] },
      { cells: [t("b-type", "Aeonik in Light, Regular and Bold")] },
      { cells: [t("b-posters", "Posters, Light. Strong. Smart. and Faster builds. Better walls., beside a worker on a wall")] },
      {
        cells: [
          t("b-cards", "Business cards leaning on AAC blocks"),
          t("b-banner", "A Build Smart, Build Green banner on a brick building"),
        ],
      },
    ],
    "bx--last",
  );
  return `<div class="story story--${SLUG} story--deck" data-story="${SLUG}">${deck}</div>`;
}
