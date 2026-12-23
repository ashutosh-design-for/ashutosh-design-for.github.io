# Home copy, value first

Updated 2026-12-23. Not committed.

The home keeps its committed design. Only the words changed. The page now reads as one pitch to a founder hiring a first designer: what I do for them, the proof, how I think, what founders say, then their turn. Numbers stay on the case pages.

The four layout variants (A to D) were dropped. A backup is in the session scratchpad (`variants-backup/`) until it is cleared.

## What changed

The copy is the value-first set from the variants, put back into the committed design, plus one new section.

| Where | Now |
|---|---|
| Hero intro (`content.ts` INTRO) | Founding product designer, AI native. I turn early AI products into ones people understand and trust, from the first sketch to the shipped frontend. |
| New: before and after (after the hero) | Heading: From raw data / to a screen anyone can read. Beside it: Fintech, health or AI, the job is the same. Here, raw agent logs became three views a team reads at a glance. I designed them and built them in React. Panels: Before (raw agent logs, drawn in code) and After (the real ArmorTools lenses clip). No section labels. |
| Skills head | What you get |
| Skill rows (`data/site.ts` SKILLS sub, also on About) | People get it on the first try / Your team ships faster, not slower / Nothing lost between design and code / You look like a company on day one |
| Statement (label What I do) | Zero to one is where I do my best work. I design the product, build it myself with agents in the loop, and leave the system underneath: the tokens and rules your team keeps shipping with. |
| Writing labels | How I think / Writing |
| Voices title | What founders say |
| Contact | What are you building? Lede: Building something new with AI and need a first designer? Tell me what it is and where it's stuck. Topic "Full-time role" is now "Founding role". |
| Meta description | Ashutosh Rana designs and builds AI products from zero to one, as the first designer on the team. |

The page now reads: who I am and what I do for you, the problem you're in, the work, what you get, why me, how I think, what founders say, your turn.

Also fixed: `core/scroll.ts` resolves a hash or element target to a page y before handing it to Lenis. Lenis measured elements against its lagging animated scroll, so in-page links overshot (the new link landed 648px past the work).

## Facts

From the resume: founding product designer at ArmorIQ (now) and Ivish AI (2025 to 2026). The Ivish entry in `data/site.ts` no longer says "Now".

## Open


- `SITE.availability` still says November.
- Nothing is committed.
