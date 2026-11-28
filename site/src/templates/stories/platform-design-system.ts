import type { Project } from "../../content";
import { bento, type Tile } from "./kit";

/**
 * The Platform design system as its v3 Behance deck, no words of its own: boards 02 to 12 in order, one per row,
 * on the same bento margins as the other case pages. Board 01, with the counts, is the page cover, so the deck
 * starts after it. The boards are white like the page, so the deck carries the kit's inset rule.
 */

const SLUG = "platform-design-system";
const b = (n: string, alt: string): Tile => ({ f: `${SLUG}/v3-${n}`, alt, fit: "cover", bg: "#ffffff" });

const BOARDS: [string, string][] = [
  ["02", "About and Styleguide: one Figma file the ArmorIQ console is built from"],
  ["03", "Typography: Geist and the headline styles"],
  ["04", "Layout: the Held actions page with its grid and margins marked"],
  ["05", "Spacing system: a stat card with its spacing marked, and the spacing scale"],
  ["06", "Colour: brand, neutrals for Light and Dark, backgrounds, status, elevation and radius"],
  ["07", "Semantic tokens: contrast pairs and the token tables for Light and Dark"],
  ["08", "Light and Dark: the same components and pages in both modes"],
  ["09", "Motion: durations, the ease out and ease in-out curves, and the ladder from tokens to framer-motion"],
  ["10", "Icons: the set on a grid, with sizes from 10 to 24 px"],
  ["11", "Status language: Good, Warn, Bad and Info, and which one to use"],
  ["12", "Brand: the ArmorIQ logo on white, black and orange, its anatomy and the mark in the product"],
];

export function story(base: string, _p: Project) {
  const deck = bento(base, BOARDS.map(([n, alt]) => ({ cells: [b(n, alt)] })), "bx--rule bx--last");
  return `<div class="story story--${SLUG} story--deck" data-story="${SLUG}">${deck}</div>`;
}
