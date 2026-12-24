export type Kind = "product" | "system" | "tool" | "brand" | "web" | "concept";

export const KINDS: Record<Kind, string> = {
  product: "Product",
  system: "Systems",
  tool: "Tools",
  web: "Web",
  brand: "Brand and print",
  concept: "Concepts",
};

/** What the result actually is. Kept separate so an output is never presented as a customer outcome. */
export type Evidence = "Shipped" | "Live prototype" | "In progress" | "Delivered to client" | "Concept";

export type Shot = {
  /** Path under public/media without extension, e.g. "shopstr/04" */
  file: string;
  alt: string;
  caption?: string;
};

export type Decision = { title: string; context: string; choice: string; cost: string };

export type Project = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  org: string;
  year: string;
  role: string[];
  kinds: Kind[];
  tier: "case" | "more";
  evidence: Evidence;
  problem?: string[];
  work: string[];
  decision?: Decision;
  result: string[];
  links?: { label: string; href: string }[];
  /** The first shot is the cover */
  shots: Shot[];
};

const ENTRIES: Project[] = [
  {
    slug: "armoriq-platform",
    name: "ArmorIQ platform",
    headline: "Making AI agent security understandable at enterprise scale",
    summary:
      "Product design and frontend on ArmorIQ's security platform, turning policies, agent activity and investigation data into an interface people can reason through and act on.",
    org: "ArmorIQ",
    year: "2026",
    role: ["Product design", "Design engineering", "React frontend"],
    kinds: ["product", "system"],
    tier: "case",
    evidence: "In progress",
    problem: [
      "Agent security is a hard interface problem. The product has to show what an agent attempted, what a policy allowed or blocked, and what a person should do next.",
      "The previous frontend had grown into many routes and inconsistent patterns. Making one screen cleaner would not make the system coherent.",
    ],
    work: [
      "I helped rebuild the interface around a shared visual language and reusable interaction patterns: information-dense dashboards, detail surfaces, policy authoring, onboarding and role-relevant overviews.",
      "I work in the React codebase as well as the design system, so a decision gets checked against real data shapes, component behaviour and implementation constraints before it is final.",
      "Role-relevant overviews follow one rule: change the order and density of information for a role, keep the navigation stable. A security lead and an engineer land on different first screens inside the same product.",
    ],
    decision: {
      title: "One policy, three views",
      context: "A policy can be written in a form, edited as YAML or laid out on a canvas. Each suits a different person and a different moment.",
      choice:
        "All three are representations of one underlying policy object. None of them is allowed to become its own copy that drifts or drops fields.",
      cost: "All three views have to round-trip every field, so adding a field to a policy means touching three editors. That is slower to build and much cheaper than a support ticket about a rule that silently changed.",
    },
    result: [
      "A more consistent foundation for the platform: shared primitives, a token system and product patterns that new features reuse.",
      "The rebuild and its backend integration are staged over time. What is shown here is implemented interface work, not a customer or revenue claim.",
    ],
    shots: [
      {
        file: "armoriq-platform/cover",
        alt: "A hand holding a phone showing the ArmorIQ platform settings screen",
        caption: "Overview. One product, re-ordered per role, so the most useful security signal is first without forking the navigation.",
      },
      {
        file: "armoriq-platform/01",
        alt: "Tab strip with Needs you, Active, Resolved and All counts, underline sliding between tabs",
        caption: "Queues. Counts sit in the tab, so the state of the work is readable before anything is opened.",
      },
    ],
  },
  {
    slug: "shopstr",
    name: "Shopstr",
    headline: "Making a Bitcoin marketplace feel usable beyond its protocol",
    summary:
      "For Summer of Bitcoin 2026 I redesigned Shopstr's buyer and seller experience and built a responsive frontend people can click through, from browsing to checkout and wallet.",
    org: "Summer of Bitcoin",
    year: "2026",
    role: ["Product design", "Research", "Design system", "Frontend"],
    kinds: ["product", "system"],
    tier: "case",
    evidence: "Live prototype",
    problem: [
      "Shopstr lets people trade goods for bitcoin over Nostr. It has to keep the rules of that ecosystem while answering a buyer's ordinary questions: what am I buying, can I trust this seller, what happens when I pay, and where does my order go?",
      "A visual refresh would have left every one of those questions open.",
    ],
    work: [
      "I mapped the buyer and seller journeys, rebuilt the information architecture, designed the component and motion systems and built a mobile-first frontend. Browse, product, cart, checkout, orders, reviews, messages, wallet, selling and communities are all in it.",
      "Each screen ships with loading, empty, no-results, not-found and populated states, because a marketplace has to work when the data is missing as well as when the demo is full.",
      "The design follows the real domain. Shipping options come from the listing, order actions depend on the person's role and community moderation follows Nostr's approval model. All data sits behind a hook layer, so connecting the live backend is a defined integration task instead of a redesign of every screen.",
    ],
    decision: {
      title: "Sats are the truth, currency is a label",
      context: "Buyers think in their own currency. The protocol and the seller think in sats, and the exchange rate moves while someone is checking out.",
      choice: "Sats stay the stored value everywhere. A currency quote is a display layer, and it locks for the length of checkout.",
      cost: "The quote can drift from the live rate during a slow checkout. I accepted that over a price changing under someone's thumb right before they pay.",
    },
    result: [
      "The standalone frontend, Figma system, flow map and maintainer handoff are complete and public.",
      "It is not yet connected to Shopstr's live Nostr backend or merged upstream, so this is a built and documented product, not a claim of adoption or conversion lift.",
    ],
    links: [
      { label: "Live redesign", href: "https://shopstr-redesign.vercel.app" },
      { label: "Code", href: "https://github.com/Ashu-2006/shopstr-redesign" },
      { label: "Figma", href: "https://www.figma.com/design/9goihW1i0AcsxkFJ0SdvZY/Shopstr-Redesign" },
    ],
    shots: [
      { file: "shopstr/cover", alt: "Shopstr redesign marketplace home on a laptop" },
      {
        file: "shopstr/01",
        alt: "Shopstr product page for a stoneware mug on a laptop",
        caption: "Browse to product. One listing language, so a buyer can scan the feed, judge a product and keep their place.",
      },
      {
        file: "shopstr/02",
        alt: "FigJam board of the buyer journey",
        caption: "Buyer journey. Discover, land, explore, evaluate, decide, pay, confirm and receive, mapped before any screen was drawn.",
      },
      {
        file: "shopstr/03",
        alt: "Design system iteration: neutral first, accents loud",
        caption: "System. Neutral ink and paper carry the structure. One accent does the emphasis and the playful set stays for moments that earn it.",
      },
      {
        file: "shopstr/04",
        alt: "Checkout review step showing order total in sats",
        caption: "Checkout. A review-before-pay step puts the order and its shipping terms in view before the irreversible action.",
      },
      {
        file: "shopstr/05",
        alt: "Seller listings and wallet balance screens",
        caption: "Wallet and orders. Payment and fulfilment states are explicit, and the next action depends on whether you are buying or selling.",
      },
      {
        file: "shopstr/06",
        alt: "Skeleton loading and empty cart states",
        caption: "States. Loading and empty screens were designed with everything else, not patched in after.",
      },
      { file: "shopstr/07", alt: "Library of 21 sticker SVGs", caption: "Stickers. 21 SVGs for the moments where the marketplace is allowed to be playful." },
      {
        file: "shopstr/08",
        alt: "Diagram of the data hook boundary between screens and backend",
        caption: "Handoff. One boundary makes the port small: screens read hooks, hooks read mock data today and Nostr later.",
      },
      { file: "shopstr/09", alt: "Shopstr 404 page", caption: "Not found. Even the dead end points back into the market." },
    ],
  },
  {
    slug: "verbx",
    name: "VerbX",
    headline: "Making translation feel like one conversation across formats",
    summary:
      "A mobile translation experience across text, voice and camera for Ivish AI, with a clear hierarchy and honest states when the language or the medium changes.",
    org: "Ivish AI",
    year: "2025",
    role: ["Product design", "Interaction design", "Brand"],
    kinds: ["product", "concept"],
    tier: "case",
    evidence: "Concept",
    problem: [
      "Translation changes shape with the medium. A typed phrase, a spoken exchange and text captured through a camera cannot all use the same interaction unchanged.",
      "It still has to feel like one product, so people recognise the input, trust the result and keep the conversation going.",
    ],
    work: [
      "I designed a shared visual and interaction language that brings text, voice and camera translation into one consistent mobile experience. Hierarchy and state changes make each mode clear without turning them into unrelated tools.",
      "The work runs from research and flows through the call experience, the brand and the places it lives outside the phone: a billboard, an event badge and a wearable concept.",
    ],
    decision: {
      title: "One conversation, three inputs",
      context: "Text, voice and camera could each have been their own screen with their own controls.",
      choice:
        "All three feed a single conversation, with the source and the translation kept side by side, so a person always knows which direction the meaning is going.",
      cost: "Camera translation has to fit a model built for short exchanges. Long documents are the case it handles least gracefully.",
    },
    result: [
      "A finished concept for a consumer app with its brand. It shows product thinking and finished interface design. It is not presented as a shipped Ivish product or as validated research.",
    ],
    links: [{ label: "Behance case study", href: "https://www.behance.net/gallery/243216093/VerbX-Designing-a-Multimodal-AI-Translation-App" }],
    shots: [
      { file: "verbx/cover", alt: "VerbX app on a phone resting on a dark ribbed surface" },
      {
        file: "verbx/01",
        alt: "VerbX translation screen in orange and lavender",
        caption: "One product, three inputs. A shared language connects text, voice and camera translation.",
      },
      {
        file: "verbx/02",
        alt: "Three call screens: incoming call and in-call controls",
        caption: "Calls. Translation inside a phone call, where the controls have to stay reachable with one thumb.",
      },
      {
        file: "verbx/03",
        alt: "Hand holding a phone with the VerbX translate screen in dark, light and colour themes",
        caption: "Conversation state. The result stays legible beside its source in every theme.",
      },
      { file: "verbx/04", alt: "Four-step design process from research to testing", caption: "Process. Research, define, design, test." },
      { file: "verbx/05", alt: "Core experience structure with flows and bento screens", caption: "Structure. The core flows and how the screens hang together." },
      { file: "verbx/10", alt: "Sign-up screen: Break language barriers, real time translate", caption: "Onboarding. Sign-up for the web portal, same voice as the app." },
      { file: "verbx/07", alt: "Billboard reading Everywhere you go your voice goes with you", caption: "Brand in the world." },
      { file: "verbx/08", alt: "Wearable translator hardware renders on purple", caption: "Hardware. A wearable concept that carries the same mark." },
    ],
  },
  {
    slug: "platform-design-system",
    name: "Platform design system",
    headline: "One Figma library for the enterprise console, from tokens to the kill switch",
    summary:
      "The Figma side of ArmorIQ's enterprise design system: 43 components, 411 variants, 121 variables and 80 icons, in five layers across 50 pages.",
    org: "ArmorIQ",
    year: "2026",
    role: ["Design systems", "Figma libraries", "Documentation"],
    kinds: ["system"],
    tier: "case",
    evidence: "Shipped",
    work: [
      "Foundations first, then components, then the product layer: approval cards, the agent kill switch and the setup wizard, all built from the same tokens in Light and Dark.",
    ],
    result: ["A Figma library of 43 components and 411 variants, documented page by page."],
    shots: [
      {
        file: "platform-design-system/v3-01",
        alt: "Platform Design System cover on ArmorIQ orange: buttons, colour palette, inputs, badges and toasts tilted beside 43 components, 411 variants, 127 variables, 80 icons and 27 text styles",
      },
      {
        file: "platform-design-system/cover",
        alt: "Command menu, approval cards, toasts and agent cards from the Platform design system, tilted over an orange band",
      },
    ],
  },
  {
    slug: "social-content-tool",
    name: "Social content tool",
    headline: "Turning a manual graphics workflow into a tool the team can use",
    summary:
      "An editor that lets the ArmorIQ team start from approved layouts, change the content and export correctly sized graphics without rebuilding every asset in a design file.",
    org: "ArmorIQ",
    year: "2026",
    role: ["Product design", "Frontend"],
    kinds: ["tool"],
    tier: "case",
    evidence: "Shipped",
    problem: [
      "Social assets were made one file at a time. That works for a designer, but every routine change went back through the same manual process.",
      "The challenge was a fast path for teammates where an accidental drag or a type change cannot break the brand.",
    ],
    work: [
      "Compose mode, the default, changes content inside a locked layout. Construct mode exposes the canvas for new templates and structural edits.",
      "Layouts and backgrounds are separate, so a composition can be reused with different imagery. Headlines fit their boxes, and the editor checks text contrast against the image underneath and adjusts the scrim when it fails.",
    ],
    decision: {
      title: "On brand in under two minutes",
      context: "The same editor serves a teammate changing a date and a designer building a new template.",
      choice: "Geometry is locked unless you switch modes. The common path is a layout, a headline and an export.",
      cost: "Someone who wants to nudge a block has to switch modes first. One extra step, in exchange for nobody breaking the grid by accident.",
    },
    result: [
      "Deployed, with 32 layouts across seven event groups and export sizes verified in tests. The asset pipeline cut the shipped image library from 42.7 MB to 4.9 MB of WebP.",
      "Those are build results. Time saved per post has not been measured, so it is not claimed.",
    ],
    shots: [
      {
        file: "social-content-tool/cover",
        alt: "Animated event post: 8 hours to automate something, ArmorIQ sponsoring Automata",
        caption: "Output. An event post made from a locked layout, with imagery swapped in.",
      },
      {
        file: "social-content-tool/01",
        alt: "Animated Armor Series post: one reach away from it",
        caption: "Series. The same system, a different layout group.",
      },
    ],
  },
  {
    slug: "armortools",
    name: "ArmorTools",
    headline: "Incident triage fell from 40 minutes to 6",
    summary:
      "I replaced raw agent logs with one run you can read as a chat, a tree or a timeline. ArmorTools is where developers see what their coding agents did.",
    org: "ArmorIQ",
    year: "2026",
    role: ["Founding product designer", "Frontend"],
    kinds: ["tool", "product"],
    tier: "case",
    evidence: "Shipped",
    problem: [
      "Observability tells a developer what ran and how long it took. Governance asks something else: was the action expected, authorised or held for review?",
      "Those answers get hard to use when trace, plan and policy live in separate interfaces.",
    ],
    work: [
      "The interface is organised around one run. Timeline, plan, policy, cost and integrity are different ways of inspecting the same execution.",
      "A developer starts from a table of runs, opens a quick detail view, then moves into the step that needs attention. Policy authoring and review stay close to the execution evidence.",
    ],
    decision: {
      title: "One run, many lenses",
      context: "Each question about a run could have had its own page.",
      choice: "Each view is a lens on the same run, and a held or blocked action always links back to the rule and the step behind it.",
      cost: "The lenses have to agree on what a step is. That constraint shapes the data model as much as the screens.",
    },
    result: [
      "Incident triage fell from 40 minutes to 6, and the run view opened every enterprise demo. 2,500+ developers use the console, and it went from $0 to $80K in revenue in two months.",
    ],
    shots: [
      {
        file: "armortools/cover",
        alt: "The ArmorTools run view: one turn of a coding agent as rows of model and tool calls, with a denied query and a blocked Slack message marked in red",
        caption: "The run view. Every call in one place, the blocked one in red.",
      },
    ],
  },
  {
    slug: "smile-share",
    name: "Smile Share",
    headline: "Making everyday giving feel possible",
    summary:
      "A donation app concept that turns small, everyday payments into acts of giving. Built at a UI/UX hackathon in 2024, where it won the Social Impact Award.",
    org: "UI/UX Hackathon",
    year: "2024",
    role: ["UX research", "Product design"],
    kinds: ["product", "concept"],
    tier: "case",
    evidence: "Concept",
    problem: [
      "Giving usually asks for a separate decision, a separate app and a number large enough to feel worth it. Most people never get to the first step.",
    ],
    work: [
      "I designed the app around a moment people already have: paying for something. Smile Share rounds the payment up and sends the difference to a campaign.",
      "The donor journey is mapped stage by stage with how the person feels at each one. Campaign pages, a stories feed and updates show where the money went, so a small gift has a visible result.",
    ],
    decision: {
      title: "Give at checkout, not in a separate app",
      context: "A dedicated donation flow competes with everything else on a phone.",
      choice: "Attach giving to a payment the person is already making, and make the amount small enough to say yes without thinking twice.",
      cost: "Small gifts can feel meaningless. The stories and updates exist to fix that, which makes the feed as important as the checkout.",
    },
    result: ["Social Impact Award at the 2024 hackathon. This is a design concept, with no launch, donation total or measured outcome claimed."],
    links: [{ label: "Case study", href: "https://flaxen-silk-89d.notion.site/Smile-Share-UX-Case-Study-89b1c0c337cc4679b87775ec3edceb11" }],
    shots: [
      { file: "smile-share/cover-behance", alt: "A hand holding Smile Share against a blue sky: Hey Change Maker, Smile with every swipe" },
      { file: "smile-share/cover", alt: "Two phones on dark rock showing the campaign page and a featured campaign" },
      { file: "smile-share/01", alt: "Phone on a concrete block showing a campaign screen" },
      {
        file: "smile-share/02",
        alt: "Checkout round-up donation flow across three phones",
        caption: "Donate with each payment. The round-up appears inside checkout, as one optional line.",
      },
      {
        file: "smile-share/03",
        alt: "Donor journey table with an emotion line",
        caption: "Journey. Where the donor hesitates, and what the product does at that moment.",
      },
      { file: "smile-share/04", alt: "Stories feed, campaign detail and update screens", caption: "After the gift. Stories and updates close the loop." },
      { file: "smile-share/06", alt: "Post your story screen with donation total", caption: "Sharing. Givers can tell the story themselves." },
      { file: "smile-share/07", alt: "Social Impact Award certificate", caption: "Social Impact Award, UI/UX Hackathon 2024." },
    ],
  },
  {
    slug: "impressions-of-japan",
    name: "Impressions of Japan",
    headline: "An editorial system where the grid holds and the pictures move",
    summary:
      "A book and magazine template that uses type, image pacing and a repeatable grid to give each story room without the publication falling apart.",
    org: "Editorial",
    year: "2025",
    role: ["Editorial design", "Type", "Layout"],
    kinds: ["brand"],
    tier: "case",
    evidence: "Shipped",
    work: [
      "The work is about rhythm: when an image should fill a spread, when a title should lead, and how a grid can hold variation without each page feeling unrelated.",
      "Canela carries the titles and Cabinet Grotesk the reading text. The grid and type are specified on their own sheet so the template can be filled by someone else.",
    ],
    result: [
      "Released free on Figma Community, where 2,259 designers have used it. NewsBreak featured it as an example of minimal book layout.",
    ],
    shots: [
      { file: "impressions-of-japan/cover", alt: "Dark cover of Impressions of Japan with a red sun, as a book in a spotlight" },
      { file: "impressions-of-japan/01", alt: "Light cover with a red sun and Japanese characters", caption: "Two covers, one system: dark and light editions." },
      { file: "impressions-of-japan/02", alt: "Open spread of the book", caption: "Pacing. A full-bleed image gives the reader a breath between text spreads." },
      { file: "impressions-of-japan/03", alt: "Open book at an angle on concrete" },
      { file: "impressions-of-japan/04", alt: "Grid and type specification sheet", caption: "Grid and type. Canela over Cabinet Grotesk." },
      { file: "impressions-of-japan/07", alt: "Editorial layout exploration across several spreads", caption: "Exploration. Spreads tried before the grid was locked." },
    ],
  },
  {
    slug: "pankti",
    name: "Pankti",
    headline: "A Latin typeface written with the Devanagari pen",
    summary:
      "One nib held at 135 degrees, letters that hang from a line the way Hindi does, and two cuts of seven letters so the hand never repeats.",
    org: "Independent",
    year: "2026",
    role: ["Type design", "Lettering", "Specimen design"],
    kinds: ["brand"],
    tier: "more",
    evidence: "In progress",
    work: [
      "Indian children learn Hindi under a headline and English on four ruled lines, often with the same pen. Across North India, sign painters still letter English at the Devanagari pen angle. Pankti draws that hand: the line is a stroke too, written last with the same nib, and where a letter opens at the top, the line opens with it.",
      "A capital's line comes down a 49 degree ramp to meet the lowercase line, so a title case word stays one written stroke. Accents sit like matras.",
    ],
    result: ["Regular 400 and Bold 700, in a 26-board specimen that sets the type on a book jacket, a tea tin, a shop board, posters and a station sign."],
    shots: [
      { file: "pankti/p01", alt: "Pankti written stroke by stroke from the font's own pen data" },
      { file: "pankti/cover", alt: "Pankti in red over a photograph of the ghats of Banaras in the 1860s" },
    ],
  },
  {
    slug: "one-strip",
    name: "One Strip",
    headline: "23 real-time 3D loops coloured by one gradient strip",
    summary:
      "No lights, no shadows, no After Effects. Every surface takes its colour from one strip by the way it faces the camera, and every loop renders live in three.js.",
    org: "Independent",
    year: "2026",
    role: ["Motion design", "Creative coding", "Shader art"],
    kinds: ["concept"],
    tier: "more",
    evidence: "In progress",
    work: [
      "I took three Cinema 4D loops apart frame by frame and found no lights in any of them. Each pixel's colour is one number, how directly the surface faces the camera, read off a gradient. I rebuilt that rule in GLSL and made it the only rule: the strip scrolls a whole number of times every 7 seconds, so each loop closes without a seam.",
      "The 23 loops are built five ways. Cloner arrays real meshes, Raymarch draws distance fields in one shader, Deform pushes dense geometry and type cut from real font files, Fields drives thousands of instanced shapes, and Finish adds halftone, LED, kaleidoscope and ink passes that never grey the colour.",
    ],
    result: ["A 31-board Behance deck: the strip key, then posters, covers and close-ups for each of the five methods."],
    shots: [
      { file: "one-strip/cover", alt: "A chain of two links in pale blue and pink against an orange gradient, coloured by facing ratio" },
      { file: "one-strip/b01", alt: "A field of glowing spheres pulsing through the strip's colours" },
    ],
  },
  {
    slug: "kuzara-green",
    name: "Kuzara Green",
    headline: "A brand for lightweight bricks that does not look like construction",
    summary:
      "Identity, website and print for Kuzara Green, a maker of eco-friendly AAC blocks. A mark built on a construction grid, a lime and teal palette and Aeonik throughout.",
    org: "Client",
    year: "2025",
    role: ["Brand identity", "Web design", "Print"],
    kinds: ["brand", "web"],
    tier: "more",
    evidence: "Delivered to client",
    work: [
      "Construction brands tend toward grey and safety orange. Kuzara's product is lighter and greener than a clay brick, so the identity leans on lime green, forest teal and warm sand.",
      "The K is drawn on a block grid, so the mark and the product share a geometry. The system runs across the website, business cards, site banners and the factory inauguration invite.",
    ],
    result: ["Identity, website design and print collateral delivered to the client."],
    shots: [
      { file: "kuzara-green/cover", alt: "Kuzara Green website hero on a monitor: eco-friendly lightweight bricks" },
      { file: "kuzara-green/01", alt: "Logo mark construction grid beside the final teal K on lime", caption: "Mark. Drawn on the same grid as a block." },
      { file: "kuzara-green/02", alt: "Palette of lime green, forest teal and warm sand", caption: "Colour. Lime, teal and sand." },
      { file: "kuzara-green/03", alt: "Aeonik type specimen", caption: "Type. Aeonik, one family for everything." },
      { file: "kuzara-green/04", alt: "Business cards leaning on concrete blocks" },
      { file: "kuzara-green/05", alt: "Build smart, build green banner on a brick building" },
      { file: "kuzara-green/07", alt: "You are invited: factory inauguration social invite" },
    ],
  },
  {
    slug: "dash",
    name: "DASH",
    headline: "A product page that does the maths before the buyer has to",
    summary:
      "DASH sells 60ml wellness shots to people who meet the brand in an Instagram ad. I redesigned how they shop: a page that answers each doubt in order, shows what results really cost, and takes a stranger from ad to checkout.",
    org: "DASH Wellness",
    year: "2026",
    role: ["Product design", "Frontend"],
    kinds: ["web", "product"],
    tier: "more",
    evidence: "Live prototype",
    work: [
      "The page is an objection ladder: buy box, then ingredients, use cases, evidence, reviews and the purchase decision, in the order a cold visitor asks.",
      "The pack selector shows per-shot price against the brand's thirty-day routine. Ingredient claims stay tied to named doses. Proposed features are labelled as proposals so a prototype addition is never mistaken for a store promise.",
      "I built the clickable purchase states: pack selector, sticky buy bar, cart drawer and checkout.",
    ],
    decision: {
      title: "Order the page by objection",
      context: "Product pages usually lead with brand story.",
      choice: "Sections follow the questions a first-time buyer asks, with the buy box always reachable.",
      cost: "The brand story moves down the page, which a brand team has to agree to.",
    },
    result: ["A working prototype and an assignment deliverable. Not evidence of a conversion lift."],
    shots: [{ file: "dash/cover", alt: "A Dash of Burn poster inside a metro carriage" }],
  },
  {
    slug: "papersseum",
    name: "Papersseum",
    headline: "A bot tournament designed so you can watch your bot fight",
    summary:
      "Papersseum is a season-long tournament where students' Python bots fight for territory every 15 minutes. I led the redesign of its web app: the structure, the design system, 14,400 pixel characters and the screens people watch.",
    org: "IIITDM Jabalpur",
    year: "2026",
    role: ["Product design", "Design system", "Frontend"],
    kinds: ["product", "web"],
    tier: "case",
    evidence: "Shipped",
    work: [
      "I mapped the platform on one FigJam board (sitemap, architecture, state machines, six flows, 165 edge cases), then built the design system, the pixel characters and the pages on it.",
    ],
    result: ["Live with 51 bots on the ladder and 4,438 matches played on 2026-10-23."],
    links: [{ label: "Live site", href: "https://papersseum.vercel.app" }],
    shots: [{ file: "papersseum/cover", alt: "Papersseum home: the wordmark beside a live arena where five pixel bots fight for territory" }],
  },
  {
    slug: "udte-bhawre",
    name: "Udte Bhawre",
    headline: "AI companions that live beside the work",
    summary: "A desktop assistant concept built around small taskbar companions, conversation and tool access, without a full application window.",
    org: "Team project",
    year: "2025",
    role: ["Interaction design", "Electron"],
    kinds: ["concept", "tool"],
    tier: "more",
    evidence: "Live prototype",
    work: [
      "What does an assistant feel like when it lives in the operating system instead of another browser tab? Udte Bhawre puts a companion on the taskbar, with conversation, multiple terminal sessions, configurable characters and tool integrations behind it.",
      "The interesting part is the movement between a lightweight prompt and a more capable control centre, and how the companion stays available without getting in the way.",
    ],
    result: ["An Electron app with a demo, built as a team."],
    shots: [{ file: "udte-bhawre/cover", alt: "The Udte Bhawre crew, Bo, Pim, Tuck, Zip and Penny, peeking over their cards" }],
  },
];

/**
 * Display order of the whole body of work: the /work/ grid and list, and each case page's index and next link.
 * Set as the /work/ grid reads at five columns with bottom-aligned covers: the case studies fill the first two
 * rows, row one is framed by the two portrait covers, row two peaks on the square one in the centre, and no two
 * neighbours, across or down, share a colour. A project missing from the list keeps its place after these.
 */
const ORDER = [
  "armoriq-platform",
  "verbx",
  "platform-design-system",
  "shopstr",
  "armortools",
  "smile-share",
  "papersseum",
  "social-content-tool",
  "one-strip",
  "impressions-of-japan",
  "kuzara-green",
  "udte-bhawre",
  "dash",
  "pankti",
];
const rank = (p: Project) => (ORDER.includes(p.slug) ? ORDER.indexOf(p.slug) : ORDER.length);
export const PROJECTS: Project[] = [...ENTRIES].sort((a, b) => rank(a) - rank(b));

export const bySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;
