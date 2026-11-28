import type { Project } from "../../content";
import { bento, type Tile } from "./kit";

/**
 * One Strip as its Behance deck, no words of its own: the 31 boards in the draft's order, stacked seamless on
 * black the way they stack on Behance. The 17 loop boards are H.264 composites of the original loops over each
 * board's static layer (the draft's GIFs band the gradients), played in view by the kit.
 */

const SLUG = "one-strip";
const b = (n: string, alt: string): Tile => ({ f: `${SLUG}/b${n}`, alt, fit: "cover", bg: "#000000" });

const BOARDS: [string, string][] = [
  ["01", "A field of glowing spheres pulsing through the strip's colours"],
  ["02", "Every piece samples one long colour strip by the way it faces the camera, and the strip scrolls a whole number of times every seven seconds"],
  ["03", "The eight strips: chains, flowers, thorns, sunset, acid, candy, cobalt and racing"],
  ["04", "01 Cloner: real meshes and one shader, arrayed like a Cinema 4D Cloner"],
  ["05", "Coupe 07: the car charges at the lens under 520 light streaks"],
  ["06", "Detail at 2.4 times: headlight flares and twelve-sample motion blur on the road"],
  ["07", "Chains, rebuilt from a Cinema 4D loop and fitted frame by frame, in two strips"],
  ["08", "Gyro Max: a brand board where the logomark never stops turning"],
  ["09", "Chain Gang II, a gig poster, and Walker, a fashion cover lit by one swinging key light"],
  ["10", "02 Raymarch: one fragment shader per piece, with shapes as distance fields"],
  ["11", "Gyroid: an album cover cut from a single implicit surface"],
  ["12", "Detail at 2 times: the strip wraps the shell by facing ratio, not by texture"],
  ["13", "Melt Bloom and Arcade: the colour is fixed in space and the geometry walks through it"],
  ["14", "Scallop Stack, a packaging wrap"],
  ["15", "03 Deform: dense geometry pushed in the vertex shader, and type extruded from real font files"],
  ["16", "Puffed and Afloat: inflated rings, then cut down to four and one word"],
  ["17", "Melting Chain: cold chrome links dripping onto a heat map"],
  ["18", "Detail at 2.2 times: normals rebuilt per vertex keep the drip readable"],
  ["19", "Mascot: a blob that breathes once every seven seconds"],
  ["20", "Ribbons, a Swiss poster, and Puff Type, two inflated lines reading one strip"],
  ["21", "04 Fields: thousands of instanced primitives driven by one field"],
  ["22", "Drift: a wave sheet that runs past the frame and dissolves into the ground"],
  ["23", "Thorn Vortex: an energy funnel on the thorns strip"],
  ["24", "Detail at 2.2 times: every thorn reads its colour from where it faces"],
  ["25", "05 Finish: a post pass that never greys the colour, from halftone and LED to ink, paper and dust"],
  ["26", "Kaleido Bloom: a textile repeat in a six-fold mirror"],
  ["27", "Detail at 3 times: CMY halftone dots, each channel on its own screen angle"],
  ["28", "LED Bloom on a stadium screen, and Halftone Chains, a zine cover"],
  ["29", "Detail at 3 times: where two blooms meet, every LED cell samples one point of the strip"],
  ["30", "Ink Sticker: an outline pass that turns any loop into a sticker sheet"],
  ["31", "Thanks for watching. Design and code by Ashutosh Rana in three.js, GLSL and opentype.js, rendered live in the browser"],
];

export function story(base: string, _p: Project) {
  const deck = bento(base, BOARDS.map(([n, alt]) => ({ cells: [b(n, alt)] })), "bx--seamless bx--last");
  return `<div class="story story--${SLUG} story--deck" data-story="${SLUG}">${deck}</div>`;
}
