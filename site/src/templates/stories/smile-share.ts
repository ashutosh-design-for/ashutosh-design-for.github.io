import type { Project } from "../../content";
import { bento, type Tile } from "./kit";

/**
 * Smile Share as its posted Behance presentation, no words of its own: all 30 boards in the published order,
 * one per row and stacked edge to edge as on Behance. The Behance cover is the page cover, so the deck opens on
 * board 01.
 */

const SLUG = "smile-share";
const b = (f: string, alt: string): Tile => ({ f: `${SLUG}/b${f}`, alt, fit: "cover", bg: "#ffffff" });

const BOARDS: [string, string][] = [
  ["01-cover", "Smile Share cover: a black and white kitchen scene with the yellow Smile Share mark"],
  ["02-intro", "Smile Share turns the change from everyday payments into meals, school fees and treatment, with the app held up in a night market"],
  ["03-process", "The process as five arcs: research, donor groups, journey, six goals, system and screens"],
  ["04-collage", "A round-up toggle for Rohan's meals, a campaign at 1,75,000 rupees and the mark on yellow"],
  ["05-logo", "The Smile Share wordmark on white, yellow and black"],
  ["06-hero", "The home screen on a phone held up in a busy street at night"],
  ["07-givers", "Two kinds of givers, heart-driven and head-driven, with four portraits"],
  ["08-problem", "The problem: giving asks for a separate decision, a separate app and an amount big enough to feel worth it"],
  ["09-insights", "What research showed: people give to people they connect with, not to a statistic"],
  ["10-journey", "The donor journey mapped stage by stage, with an emotion line"],
  ["11-goals", "Six design goals, each built on a principle of how people give"],
  ["12-type", "Plus Jakarta Sans and Inter, with yellow, black and white"],
  ["13-built", "What we built: a spread of the app's screens"],
  ["14-stage", "The home screen on a phone over a dark crowd"],
  ["15-home", "Home leads with a person, then the campaign, then how much is left to raise"],
  ["16-chapter-pay", "Chapter: Donate with every payment, on yellow"],
  ["17-setup", "Setup: choose a cause, set limits, connect your apps"],
  ["18-roundup", "The round-up line at checkout: round up 13 rupees for Rohan's meals"],
  ["19-campaign", "A campaign tells one person's story and takes a gift in three taps"],
  ["20-progress", "A campaign's progress over a photograph of children"],
  ["21-chapter-stories", "Chapter: Stories close the loop, on black"],
  ["22-stories", "The stories feed, a story and Post your story"],
  ["23-share", "Giving is contagious: a personal message to share after a gift"],
  ["24-new", "The update that reaches you: a lock screen notification and the monthly summary"],
  ["25-counter", "A shopkeeper holding the app at a shop counter"],
  ["26-donations", "Every gift in one place: the donations history"],
  ["27-explore", "Explore: browse by cause, trending and critical"],
  ["29-all", "About sixty screens, one system"],
  ["30-billboard", "A billboard over a street: Round up. Feed a child."],
  ["32-close", "Thanks for scrolling, with the app in hand"],
];

export function story(base: string, _p: Project) {
  const deck = bento(base, BOARDS.map(([f, alt]) => ({ cells: [b(f, alt)] })), "bx--seamless bx--last");
  return `<div class="story story--${SLUG} story--deck" data-story="${SLUG}">${deck}</div>`;
}
