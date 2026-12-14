import type { Project } from "../../content";
import { bento, type Tile } from "./kit";

/**
 * ArmorTools as a Behance presentation, no words of its own: the boards he approved (Four agents, the bleed, the
 * gallery, the bento, the diptych), five new boards in the same shell with more of the console, the composed
 * screens from Figma, and the recordings. The Showcase product clips (chat morph, chat answer, inbox stack, swap,
 * period switch, intent approve, daily briefing demo and email week, plan toggle) sit beside the boards they prove;
 * the chat morph replaced the static chat board as the opener (2026-12-15). Tiles wipe open.
 */

const SLUG = "armortools";
const t = (f: string, alt: string, pad = false): Tile => ({ f: `${SLUG}/${f}`, alt, fit: pad ? "contain" : "cover", pad, bg: "#141416" });

export function story(base: string, _p: Project) {
  const deck = bento(
    base,
    [
      { cells: [t("v-chat-morph", "The AI chat empty state, before and after: Inty asks what we should look into")] },
      { cells: [t("p-four", "Four agents. One list."), t("p-allnight", "Your agents ran all night. Here's what needs you."), t("p-bento", "Every agent run, in one place")] },
      { cells: [t("v-chat-answer", "Asking the chat how many tokens were used: the answer streams in with its table"), t("v-inbox", "The Inbox row fans out on hover into today's briefing and two held approvals")] },
      { cells: [t("p-setup", "New account, two steps: the setup home")] },
      { cells: [t("v-swap", "Seven surfaces of the console, one cut after another"), t("v-period", "Home tiles redraw as the period moves from 24h to 7d to 30d")] },
      { cells: [t("p-shadow", "New rules watch first: a policy in safe mode")] },
      { cells: [t("v-approve", "Approving a held refund plan in Intent Plans")] },
      { cells: [t("p-policies", "Policies with suggested detections"), t("p-cost", "What your agents cost"), t("v-range", "Changing the analytics range")] },
      { cells: [t("p-briefing", "Last night, in a line: the daily briefing")] },
      { cells: [t("v-briefing-demo", "The daily briefing in the console, opened from its summary"), t("v-briefing-week", "One week of the daily briefing email in one slot, the dither header morphing day to day")] },
      { cells: [t("p-diptych", "Record, check, block: every tool call and why")] },
      { cells: [t("p-keys", "One key per agent: API keys in settings"), t("v-plans", "Plan cards switching between Monthly and Yearly")] },
      { cells: [t("v-film", "The ArmorTools film")] },
    ],
    "bx--last",
  );
  return `<div class="story story--${SLUG} story--deck" data-story="${SLUG}">${deck}</div>`;
}
