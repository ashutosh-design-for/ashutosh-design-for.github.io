import type { Project } from "../../content";
import { bento, type Tile } from "./kit";

/**
 * Pankti as its Behance specimen, no words of its own: boards 02 to 26 in order, one per row with the kit gap so
 * each reads as its own slide, closing on the Banaras plate (V12). Board 01, the name written stroke by stroke, is
 * the page cover, so it plays in the hero instead. Banaras, Ramayana and the Bhagavata folio move as they scroll in.
 */

const SLUG = "pankti";
const b = (f: string, alt: string): Tile => ({ f: `${SLUG}/${f === "cover" ? f : `p${f}`}`, alt, fit: "cover", bg: "#d9cfbd" });

const BOARDS: [string, string][] = [
  ["02", "English, written by a hand that learned Hindi first"],
  ["03", "Ek pankti, one line: Devanagari and Latin hanging from the same line, and the name in both scripts"],
  ["04", "Ribbons: the n and k drawn as nib ribbons, with the stroke and the nib cut marked"],
  ["05", "One nib at 135 degrees, four directions, and one letter in three strokes"],
  ["06", "Kasi over Raja Amethi's temple in Benares, photographed by Samuel Bourne in the 1860s"],
  ["07", "Banaras set under Samuel Bourne's photograph of the bank of the Ganges"],
  ["08", "Open mouths: where a letter opens at the top, the line opens too, in Latin and Devanagari"],
  ["09", "The title case step: Delhi, Dhaka, Kathmandu, Lahore and Varanasi"],
  ["10", "Three words from Benares: Mandir, Pathsala and Ghat under old photographs"],
  ["11", "The step at every capital, large on dark"],
  ["12", "The step close up: a 49 degree ramp from the cap line to the lowercase line"],
  ["13", "Bhagavata Purana beside a folio of the Isarda Bhagavata Purana, 1560 to 1565"],
  ["14", "Accents as matras: macron, dot above and dot below"],
  ["15", "The n and k cropped large in red"],
  ["16", "The contextual pen: occasion and consonance set with first cuts, second cuts and single forms"],
  ["17", "Two cuts of o, and the two laid over each other 8 degrees apart"],
  ["18", "Regular 400: Ramayana, a line of writing, over the Battle at Lanka from the Mewar Ramayana"],
  ["19", "The Isarda Bhagavata folio with Bhagavata set in Pankti"],
  ["20", "In use: a book jacket for The Ghats at Dawn"],
  ["21", "In use: a Darjeeling tea tin label"],
  ["22", "In use: a shop board for Lakshmi Mithai in Devanagari and Pankti"],
  ["23", "In use: festival posters for Dev Dipavali and Diya"],
  ["24", "Matchbox labels: Diya, Mor, Ramat, Tara and Hathi"],
  ["25", "In use: a poster series, Kasi, Ganga and Katha"],
  ["26", "In use: a bi-script station board for Varanasi Junction"],
  ["cover", "Pankti in red over a photograph of the ghats of Banaras in the 1860s"],
];

export function story(base: string, _p: Project) {
  const deck = bento(base, BOARDS.map(([f, alt]) => ({ cells: [b(f, alt)] })), "bx--last");
  return `<div class="story story--${SLUG} story--deck" data-story="${SLUG}">${deck}</div>`;
}
