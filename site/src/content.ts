/**
 * The words come from the content modules in ./data and the media from public/.
 * The About copy lives here because nothing else uses it.
 */
export { PROJECTS, KINDS, bySlug, type Project, type Shot } from "./data/projects";
export { PLAY, PLAY_KINDS, type Play } from "./data/playground";
export { WRITING, type Post } from "./data/writing";
export { SITE, SOCIALS, EXPERIENCE, EDUCATION, PRINCIPLES, CAPABILITIES, FACTS, QUOTES, SKILLS, type Quote, type Skill } from "./data/site";
import media from "./data/media.json";

/** w and h: the full cut. sw: the width of its -sm cut, which every still has */
export type MediaInfo = { w: number; h: number; sw?: number; video?: boolean; schematic?: boolean };
export const MEDIA = media as Record<string, MediaInfo>;

export const INTRO =
  "Founding product designer at two AI startups, five years in. I design the product, build the frontend and set up the systems that let the team ship without waiting on design.";

export const ABOUT = {
  /** The About page, Vedant style: one line, two short paragraphs, the photos and the connection line (lead) */
  hero: "Ash, a.k.a. Ashutosh Rana, is a founding product designer who builds the product and the systems that keep AI teams shipping.",
  /** Intro: one large line, then two short paragraphs beside the portrait */
  intro: "Most of my work happens before a company has a design team.",
  now: "At ArmorIQ, a security platform for AI agents, I'm the founding designer: the product, the brand, most of the frontend, and the design system and tools the team ships with. At Ivish AI I brought a consumer app, the bank apps and a web dashboard into one design language.",
  origin:
    "I taught myself design from YouTube during the 2020 lockdown in Jabalpur, India, and I'm the first in my family to choose it. I've been at it every week since.",
  facts: [
    { value: "2020", label: "Started designing" },
    { value: "2", label: "Founding design roles, both AI" },
    { value: "2nd", label: "Hackbyte 4.0, of 120+ teams" },
  ],
  /** What a team gets: outcomes, not output counts (case-study rule 29) */
  gives: [
    {
      title: "A product that holds up on real data",
      body: "Flows first, then every state the demo skips: empty, held, failed, offline. I design it and build the frontend myself, so nothing gets lost at handoff.",
    },
    {
      title: "A system the team builds from",
      body: "Tokens and components that mean the same thing in Figma and in code. Most new screens ship without waiting for a design review.",
    },
    {
      title: "Tools that take the busywork",
      body: "Internal tools for the jobs that eat a team's week. At ArmorIQ, an on-brand post now takes minutes, not most of an hour.",
    },
  ],
  ask: "Building with AI and need a first designer?",
  title: "I design the product, build it, and build the system behind it.",
  lead: "I'm Ashutosh, a product designer from Jabalpur, India. I taught myself design from YouTube during the 2020 lockdown, and I'm the first person in my family to choose it.",
  body: [
    "I'm the founding designer at ArmorIQ, a security platform for AI agents. I own the product and the brand, write most of the frontend, and built the design system and internal tools the team ships with. I'm also the founding designer at Ivish AI, where I brought a consumer app, the bank apps and a web dashboard into one design language. This summer I was on Summer of Bitcoin's designer track, redesigning Shopstr.",
    "The system carries the decisions, so most new screens ship without waiting for a design review, and the brand stays consistent when someone else makes the graphic.",
  ],
};

export const LEDE = {
  work: "Products, design systems and internal tools for teams building with AI.",
  more: "Brand and web work for clients, and things built against a deadline.",
  play: "Explorations in motion and interaction, pushed further than any product brief allows.",
};
