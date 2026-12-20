export const SITE = {
  name: "Ashutosh Rana",
  role: "Founding product designer",
  url: "https://ashutoshdesigns.me",
  /* The public inbox, as on the old site */
  email: "ashutosh.designs0402@gmail.com",
  /** Cal.com page with 15 and 30 minute intro calls */
  booking: "https://cal.com/ashutosh-rana",
  /* Where he is based, shown in the credits */
  location: "Bangalore, India",
  /** The short place name beside every clock */
  city: "India",
  /** Every clock on the site runs on India time */
  timeZone: "Asia/Kolkata",
  availability: "Taking on one freelance project for November",
  description:
    "Ashutosh Rana, founding product designer for AI startups. Product, frontend and the systems that let a team ship without waiting on design.",
};

/** download: the file name a browser saves the link as (same-origin files only) */
export type Social = { label: string; handle: string; href: string; download?: string };

export const SOCIALS: readonly Social[] = [
  { label: "X", handle: "@AshutoshDes", href: "https://x.com/AshutoshDes" },
  { label: "LinkedIn", handle: "ashutosh-rana04", href: "https://www.linkedin.com/in/ashutosh-rana04" },
  { label: "Behance", handle: "ashutoshrana04", href: "https://www.behance.net/ashutoshrana04" },
  { label: "Dribbble", handle: "Ash_Designs_", href: "https://dribbble.com/Ash_Designs_" },
  { label: "GitHub", handle: "Ashu-2006", href: "https://github.com/Ashu-2006" },
  { label: "Resume", handle: "PDF", href: "/resume.pdf", download: "Ashutosh_Rana_Product_Designer_Resume.pdf" },
];

export const NAV = [
  { label: "Work", path: "work/" },
  { label: "Playground", path: "playground/" },
  { label: "About", path: "about/" },
  { label: "Contact", path: "#contact" },
] as const;

export type Role = {
  org: string;
  title: string;
  when: string;
  note: string;
  current?: boolean;
  /** Project slugs made in this role. The home index links them and its preview cycles through them */
  projects: string[];
};

export const EXPERIENCE: Role[] = [
  {
    org: "ArmorIQ",
    title: "Founding product designer",
    when: "Now",
    note: "Security for AI agents. The product, the frontend, and the design system and internal tools the team ships with.",
    current: true,
    projects: ["armoriq-platform", "platform-design-system", "social-content-tool", "armortools"],
  },
  {
    org: "Ivish AI",
    title: "Founding product designer",
    when: "Now",
    note: "Multimodal translation across text, voice and video. Design across the mobile apps and the platform, on one component system.",
    current: true,
    projects: ["verbx"],
  },
  {
    org: "Summer of Bitcoin",
    title: "Designer track",
    when: "2026",
    note: "Redesigned Shopstr, a Nostr marketplace, and built the frontend.",
    projects: ["shopstr"],
  },
  {
    org: "Freelance",
    title: "Product design and build",
    when: "Ongoing",
    note: "Brand, web and product for founders and small teams.",
    projects: ["kuzara-green", "impressions-of-japan"],
  },
  {
    org: "Independent",
    title: "Side projects, made in public",
    when: "Since 2024",
    note: "A typeface, a shader system and AI companions that live in the taskbar.",
    projects: ["pankti", "one-strip", "udte-bhawre"],
  },
];

export const EDUCATION = {
  org: "IIIT Jabalpur",
  title: "BTech, Design",
  when: "2024 - 2028",
  note: "Runner-up at Hackbyte 4.0, out of 120+ teams.",
};

export const PRINCIPLES = [
  {
    title: "Read the codebase first",
    body: "Before I open Figma I open the repo. The data shapes, the components that already exist and the API that answers slowly decide more of the interface than a moodboard does.",
  },
  {
    title: "Design every state",
    body: "Empty, loading, error, partial, the 400-row table and the name that does not fit. A screen that only works in the demo is a screen that breaks on Tuesday.",
  },
  {
    title: "Ship the system, not the screen",
    body: "One good page is easy. The tenth page staying consistent is the job, so I hand over tokens, components and rules the team builds from without waiting on me.",
  },
] as const;

export const CAPABILITIES = {
  design: [
    "Product design",
    "Design systems and tokens",
    "Data-dense dashboards",
    "Onboarding flows",
    "AI product UX",
    "UX audits",
    "Landing pages",
  ],
  build: ["React and TypeScript", "HTML, CSS and motion", "Vite and Next.js", "Framer", "Figma, variables and libraries", "Cursor and v0"],
} as const;

export const FACTS = [
  { value: "2020", label: "Started learning design from YouTube, during lockdown" },
  { value: "2nd", label: "Place at Hackbyte 4.0, out of 120+ teams" },
  { value: "SoB '26", label: "Summer of Bitcoin, Designer track at Shopstr" },
] as const;

/** photo: a media key (public/media/voices/<name>.jpg); without one the slide shows initials */
export type Quote = { text: string; name: string; role: string; photo?: string };

/* Verbatim from the old site (ashutoshdesigns.me), typos fixed. Names and titles checked against LinkedIn, Oct 2026. */
export const QUOTES: Quote[] = [
  {
    text: "As a founding designer, Ashutosh led the design across multiple products, including mobile apps and SaaS platforms. He built a scalable component system in Figma, which improved design consistency and made it easier for developers to implement features efficiently.",
    name: "Ankith M",
    photo: "voices/ankith",
    role: "Co-founder, Ivish AI (VerbX)",
  },
  {
    text: "Helped us define the flows and designed core screens for our AI communication tools. His focus on clarity made complex AI interactions feel simple for users.",
    name: "Sahith Vutukuri",
    photo: "voices/sahith",
    role: "Founder and CEO, Ivish AI",
  },
  {
    text: "Our website conversion rate improved significantly thanks to Ashutosh's expertise.",
    name: "Sanjay Kumar",
    photo: "voices/sanjay",
    role: "Co-founder, Kuzara Green",
  },
  {
    text: "He went beyond visuals, restructuring our content and user flow made our offering much easier to understand. The site not only looked better but communicated our product more clearly.",
    name: "Ujjwal",
    photo: "voices/ujjwal",
    role: "Co-founder, BeBest",
  },
];

/**
 * One tile in a skill strip: a media key (still or clip) and, for raw captures, the padded card it sits in
 * (rule 8 of the case-study rulebook). "grey" and "ink" are the site's surfaces; any other value is a brand colour.
 */
export type SkillTile = { file: string; alt: string; frame?: "grey" | "ink" | `#${string}` };
export type Skill = { name: string; sub: string; body: string; tiles: SkillTile[] };

/**
 * Home and About, Skill(s): four rows. Every tile has to prove the skill it sits under, so the rows show isolated
 * components, boards and clips rather than full screens, which turn to noise at strip height. Covers shown in Work
 * are not repeated here. Strip clips live in media/skills/ as small encodes (440 px tall) so the home page stays light.
 */
export const SKILLS: Skill[] = [
  {
    name: "Product design",
    sub: "Flows and edge cases",
    body: "Flows first, then every state the demo skips: empty, held, failed, offline. Screens that still work when the data is real.",
    tiles: [
      { file: "skills/approval-held", alt: "ArmorIQ approval stack: a $184,000 wire held until a person approves it, then signed to the audit trail" },
      { file: "skills/inbox-stack", alt: "ArmorIQ Tools sidebar inbox fanning out into the daily briefing and two held approvals" },
      { file: "armoriq-platform/kill-intent", alt: "Kill switch options: pause for a minute, triage for 30 minutes, or contain until a human lifts it", frame: "ink" },
      { file: "skills/navu-handover", alt: "Navu Kavacha handover flow across three phone screens", frame: "grey" },
      { file: "papersseum/fj-states", alt: "Papersseum state machines mapped in FigJam", frame: "grey" },
    ],
  },
  {
    name: "Design systems",
    sub: "Tokens, states, themes",
    body: "Tokens and components that mean the same thing in Figma and in code, so new screens ship without a design review and the tenth page is as clean as the first.",
    tiles: [
      { file: "skills/ds-button", alt: "ArmorIQ Button morphing through its lifecycle on the system's own easing: rest, hover, pressed, pending with the spinner, settled with the tick, disabled, focus ring, then the secondary, danger and dangerSoft variants" },
      { file: "skills/ds-themes", alt: "The Papersseum podium split down the middle: the light theme on the left, the dark theme on the right, the winning pixel bot inverting across the seam" },
      { file: "skills/ds-banners", alt: "ArmorIQ Banner in its four tones: info, good, warn and bad" },
      { file: "skills/ds-forms", alt: "ArmorIQ forms pattern, a slug error and the primary action, wiping between the light and dark themes" },
      { file: "skills/ds-badges", alt: "ArmorIQ StatusBadge tones, Active, Pending, Revoked, Draft and View only, in light above dark" },
    ],
  },
  {
    name: "Design engineering",
    sub: "React, motion, shaders",
    body: "I build what I design. Interactions, characters and shaders get tuned in the browser, where they actually run.",
    tiles: [
      { file: "skills/udte-states", alt: "Udte Bhawre character Bo cycling through twelve states, from hatching to returning" },
      { file: "papersseum/clip-forge", alt: "Papersseum character forge building a pixel bot part by part", frame: "grey" },
      { file: "skills/one-strip-palette", alt: "One Strip playground recolouring a live three.js loop by swapping its colour strip" },
      { file: "skills/dash-sticky", alt: "DASH mobile buy box that stays in reach while the page scrolls", frame: "#f6c9b8" },
      { file: "skills/sct-reroll", alt: "Social content tool rerolling one template into new layouts" },
    ],
  },
  {
    name: "Brand and type",
    sub: "Marks, type, characters",
    body: "Marks, a typeface and a cast of characters. A brand should still be recognisable with the logo covered.",
    tiles: [
      { file: "skills/pankti-ramayana", alt: "Pankti set over a Mewar Ramayana painting" },
      { file: "kuzara-green/b-mark", alt: "Kuzara Green mark on its construction grid beside the final K on lime" },
      { file: "udte-bhawre/n-team", alt: "The Udte Bhawre crew: Bo, Pim, Tuck, Zip and Penny" },
      { file: "pankti/p03", alt: "Pankti: one line in Devanagari and Latin, written with the same pen" },
      { file: "impressions-of-japan/b-dark", alt: "Impressions of Japan dark edition cover" },
    ],
  },
];
