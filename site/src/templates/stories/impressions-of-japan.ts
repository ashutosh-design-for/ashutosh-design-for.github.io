import type { Project } from "../../content";
import { bento, type Tile } from "./kit";

/**
 * Impressions of Japan as its presentation, no words of its own: the flat lay, the brief with the grid, the type,
 * the spread exploration and the open book, closing on the two editions side by side. The dark edition is the page
 * cover, so it returns only in the closing pair.
 */

const SLUG = "impressions-of-japan";
const t = (f: string, alt: string, bg = "#e9e9e7"): Tile => ({ f: `${SLUG}/${f}`, alt, fit: "cover", bg });

export function story(base: string, _p: Project) {
  const deck = bento(
    base,
    [
      { cells: [t("b-flat", "The light cover and an open spread of Impressions of Japan, flat on grey")] },
      { cells: [t("b-brief", "The brief and the grid: page size, margins and column measures marked in red")] },
      { cells: [t("b-type", "Typography: Canela for headings at 30 px, Cabinet Grotesk for body text at 12 px")] },
      { cells: [t("b-explore", "Editorial layout exploration: six spreads of photographs, pull quotes and Japanese characters")] },
      { cells: [t("b-open", "The book open on a concrete block")] },
      {
        cells: [
          t("b-dark", "The dark edition, Japan Impression, as a book in a spotlight"),
          t("b-light", "The light edition with a red sun, as a book in a spotlight"),
        ],
      },
    ],
    "bx--last",
  );
  return `<div class="story story--${SLUG} story--deck" data-story="${SLUG}">${deck}</div>`;
}
