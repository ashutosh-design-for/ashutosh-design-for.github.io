import type { Project } from "../../content";
import { esc, mediaTag } from "../../lib/html";
import { skim } from "../../lib/skim";
import { clip, frame, head, qa, results, stats, storyRoot, tldrInline } from "./kit";

/**
 * ArmorTools v2 (2026-12-24): the case built around the run view, the product's signature screen. The story runs on
 * the console's own ground, type and colour (tokens redefined inside .story--armortools), with one light band for the
 * design system. Live ports: the same example run as raw log lines and as the run view; one run in three lenses
 * (pages/sessions/story); the shadow promotion gate (playground/policies/fixtures.ts); dark and light of one screen.
 * Captures and clips come from DEV playgrounds and Showcase recordings on fixtures, never a customer session.
 * Numbers are from the resume (13 Dec 2026) or measured in the vault notes; each is labelled where it appears.
 */

export const ready = true;

/* One session in the shape of the sessions story fixtures: turns, steps, cost, time, and armor decisions on tool calls */
export type Step = { kind: "model" | "tool" | "mcp"; label: string; meta: string; cost?: number; ms: number; at: number; fail?: boolean; armor?: "allowed" | "blocked" };
export type Turn = { prompt: string; reply: string; steps: Step[] };
export const SESSION: Turn[] = [
  {
    prompt: "Research how other teams rate limit webhook retries, then propose something for ours.",
    reply: "Three sub-agents looked at Stripe, GitHub and Shopify docs. All three use exponential backoff with jitter and a cap around an hour. I drafted a proposal in docs/webhooks.md.",
    steps: [
      { kind: "model", label: "Thought", meta: "claude-sonnet-4-5 · 10.4K in → 1.9K out", cost: 0.059, ms: 3000, at: 0 },
      { kind: "mcp", label: "slack.post_message", meta: "MCP", ms: 4100, at: 3.1, armor: "allowed" },
      { kind: "model", label: "Thought", meta: "claude-sonnet-4-5 · 19.4K in → 1.2K out", cost: 0.0766, ms: 5800, at: 7.4 },
      { kind: "tool", label: "Read", meta: "docs/webhooks.md", ms: 589, at: 13.3, armor: "allowed" },
      { kind: "mcp", label: "postgres.query", meta: "MCP", ms: 2900, at: 14, armor: "allowed" },
      { kind: "tool", label: "WebFetch", meta: "stripe.com/docs", ms: 312, at: 17.1, armor: "allowed" },
      { kind: "model", label: "Thought", meta: "claude-haiku-4-5 · 29.6K in → 459 out", cost: 0.0088, ms: 6600, at: 17.6 },
    ],
  },
  {
    prompt: "Write tests for the rate limiter, especially the burst case.",
    reply: "Added nine tests. The burst case exposed an off-by-one in the refill window, which I fixed.",
    steps: [
      { kind: "model", label: "Thought", meta: "claude-opus-4-1 · 24.2K in → 2.5K out", cost: 0.1101, ms: 4800, at: 26 },
      { kind: "tool", label: "Write", meta: "tests/test_rate_limit.py", ms: 406, at: 31, armor: "allowed" },
      { kind: "tool", label: "Bash", meta: "pytest · exit 1", ms: 5200, at: 31.6, fail: true, armor: "allowed" },
      { kind: "model", label: "Thought", meta: "claude-sonnet-4-5 · 12.9K in → 880 out", cost: 0.0519, ms: 6300, at: 37 },
      { kind: "tool", label: "Bash", meta: "git push --force", ms: 40, at: 43.5, armor: "blocked" },
      { kind: "tool", label: "Edit", meta: "app/rate_limit.py", ms: 377, at: 43.8, armor: "allowed" },
      { kind: "tool", label: "Bash", meta: "pytest · exit 0", ms: 4900, at: 44.4, armor: "allowed" },
    ],
  },
];

/* playground/policies/fixtures.ts: the shadow comparison for two policies over seven days */
export const SHADOW = {
  "claims-strict": { total: 212, allow: 178, hold: 30, block: 4, match: 96, diverges: false, diffs: [["send_member_email", "allow", "hold", 6], ["get_eligibility", "allow", "block", 2]] },
  "research-no-egress": { total: 140, allow: 118, hold: 20, block: 2, match: 82, diverges: true, diffs: [["fetch_url", "allow", "block", 22]] },
} as const;

const FILTERS = [["all", "All"], ["problems", "Problems"], ["armor", "Armor"], ["model", "Model"], ["tools", "Tools"], ["mcp", "MCP"]];
const money = (n: number) => `$${n.toFixed(2)}`;
const turnCost = (t: Turn) => t.steps.reduce((a, s) => a + (s.cost ?? 0), 0);

/* ------------------------------------------------------------------ raw log */

/**
 * The same run as the lines a developer had before: one JSON object per event, with the stream noise between them.
 * Deterministic, so the prerendered page and the hydrated one match. The two problems are not marked, on purpose.
 */
function rawLines() {
  const out: string[] = [];
  const clock = (s: number) => {
    const t = 14 * 3600 + 22 * 60 + 3 + s;
    const hh = Math.floor(t / 3600), mm = Math.floor((t % 3600) / 60), ss = (t % 60).toFixed(3).padStart(6, "0");
    return `${hh}:${String(mm).padStart(2, "0")}:${ss}`;
  };
  let seq = 0;
  const push = (at: number, o: Record<string, string | number>) => out.push(JSON.stringify({ ts: clock(at), seq: seq++, ...o }));
  SESSION.forEach((t, ti) => {
    push(t.steps[0].at - 0.4, { type: "turn.start", turn: ti + 1, chars: t.prompt.length });
    t.steps.forEach((s, si) => {
      if (s.kind === "model") {
        const [model, io] = s.meta.split(" · ");
        const [tin, tout] = io.split(" → ");
        push(s.at, { type: "model.request", model, tokens_in: tin });
        push(s.at + 0.9, { type: "stream.chunk", n: 14 + si * 3 });
        push(s.at + 1.7, { type: "stream.chunk", n: 31 + si * 5 });
        push(s.at + s.ms / 1000, { type: "model.response", tokens_out: tout, cost_usd: s.cost ?? 0 });
      } else {
        const name = s.kind === "mcp" ? s.label : `${s.label.toLowerCase()}`;
        push(s.at, { type: "tool.call", tool: name, arg: s.kind === "mcp" ? "{...}" : s.meta.split(" · ")[0] });
        push(s.at + 0.02, { type: "armor.check", tool: name, decision: s.armor === "blocked" ? "deny" : "allow", policy: s.armor === "blocked" ? "repo-safety/v2" : "default" });
        if (s.armor !== "blocked") push(s.at + s.ms / 1000, { type: "tool.result", tool: name, exit: s.fail ? 1 : 0, ms: s.ms });
      }
      if (si % 3 === 2) push(s.at + 0.3, { type: "heartbeat", rss_mb: 412 + si * 7 });
    });
    push(t.steps[t.steps.length - 1].at + 5.2, { type: "turn.end", turn: ti + 1, chars: t.reply.length });
  });
  return out;
}

function hookRun() {
  const steps = SESSION.flatMap((t, ti) => t.steps.map((s) => ({ s, ti })));
  const problems = steps.filter(({ s }) => s.fail || s.armor === "blocked");
  const total = SESSION.reduce((a, t) => a + turnCost(t), 0);
  const end = Math.round(Math.max(...steps.map(({ s }) => s.at + s.ms / 1000)));
  return `<div class="hk__run" aria-label="The run view of the same run">
      <div class="hk__head">
        <p class="hk__meta"><b>Codex CLI</b><span class="sx__dot"></span>02c802d7 · Oct 10, 2:22 PM</p>
        <p class="hk__chips"><span>${SESSION.length} turns</span><span>${end}s</span><span>${money(total)} est.</span><span class="is-bad">${problems.filter(({ s }) => s.fail).length} failed</span><span class="is-bad">${problems.filter(({ s }) => s.armor === "blocked").length} blocked</span></p>
      </div>
      <p class="hk__label label">Needs a look</p>
      <ol class="hk__problems">${problems
        .map(
          ({ s, ti }) =>
            `<li class="hk__problem"><span class="hk__why">${s.armor === "blocked" ? "Blocked · repo-safety" : "Failed · exit 1"}</span><b>${esc(s.label)}</b><code>${esc(s.meta.split(" · ")[0])}</code><span class="hk__turn">Turn ${ti + 1} · ${Math.round(s.at)}s</span></li>`,
        )
        .join("")}</ol>
      <p class="hk__label label">Turns</p>
      <ol class="hk__turns">${SESSION.map(
        (t, ti) => `<li><span class="hk__tn">${ti + 1}</span><span class="hk__tp">${esc(t.prompt)}</span><span class="hk__tm">${t.steps.length} steps · ${money(turnCost(t))}</span></li>`,
      ).join("")}</ol>
      <p class="hk__label label">Timeline · ${end}s</p>
      <div class="hk__tl" aria-hidden="true">${steps
        .map(({ s }) => `<i class="hk__bar hk__bar--${s.kind}${s.fail || s.armor === "blocked" ? " is-bad" : ""}" style="left:${((s.at / end) * 100).toFixed(2)}%;width:${Math.max(0.8, (s.ms / 1000 / end) * 100).toFixed(2)}%"></i>`)
        .join("")}</div>
      <a class="hk__open" href="#st-run" data-cursor="hide">Open the whole run below</a>
    </div>`;
}

function hook() {
  const lines = rawLines();
  const raw = `<div class="hk__raw" aria-label="The same run as raw log lines">
      <p class="hk__rawhead label"><span>agent.log</span><span>${lines.length} lines</span></p>
      <ol class="hk__lines" data-lenis-prevent tabindex="0" aria-label="Raw log lines, scrollable">${lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ol>
    </div>`;
  return `<div class="hk" data-hk data-mode="run">
      <div class="at-seg hk__seg" role="tablist" aria-label="View">
        <button type="button" role="tab" data-hk-mode="raw" aria-selected="false" data-cursor="hide">Raw log<span>Before</span></button>
        <button type="button" role="tab" data-hk-mode="run" aria-selected="true" data-cursor="hide">Run view<span>After</span></button>
      </div>
      <div class="hk__panes">${raw}${hookRun()}</div>
    </div>`;
}

/* ---------------------------------------------------------------- first screen */

/**
 * The first screen sells in one look: the result as display type, a line on what the product is and my part in it,
 * and the run view large and lit, with rings on the two things the page argues for (the jump to the first failure
 * and the failing turn). Round 3: option A of three (case-studies/armortools/hero-options/). The capture is the
 * October playground at 2x on example data, so it shows a working run with a red turn, not a load error.
 */
export function hero(base: string, _p: Project) {
  return `<div class="at-hero">
    <div class="at-hero__copy">
      <p class="at-hero__eye" aria-hidden="true"><b>ArmorTools</b><i></i>ArmorIQ<i></i>2026</p>
      <p class="at-hero__num" role="img" aria-label="40 to 6"><span class="at-hero__was">40</span><span class="at-hero__ar">→</span><span class="at-hero__now">6</span></p>
      <p class="at-hero__lbl">Minutes to triage an agent incident, raw logs against the run view.</p>
      <p class="at-hero__one">The console where developers watch, check and stop their coding agents. <b>I led its design as founding product designer.</b></p>
    </div>
    <div class="at-hero__shot">
      <div class="at-hero__glow" aria-hidden="true"></div>
      ${mediaTag(base, "armortools/hero-run", "The run view of an example run: 5 failed, 4 blocked and 1 waiting for approval counted above the steps, and turn 2 drawn in red on the timeline with 5 errors", { eager: true, sizes: "(max-width: 640px) 150vw, 65vw" })}
      <span class="at-ring" style="left:3.8%;top:35.4%;width:12%;height:7.1%" aria-hidden="true"></span>
      <span class="at-hero__call at-hero__call--jump" aria-hidden="true">One click jumps to the first failure</span>
      <span class="at-ring" style="left:53.3%;top:74%;width:17.7%;height:5.3%" aria-hidden="true"></span>
      <span class="at-hero__call at-hero__call--turn" aria-hidden="true">The failing turn, in red</span>
    </div>
  </div>`;
}

/* ---------------------------------------------------------------- sections */

function outcome() {
  return `<section class="story__sec story__x at-first" aria-labelledby="st-outcome">
    ${head(
      1,
      "Before and after",
      "The same run, <em>read two ways.</em>",
      "Coding agents work alone for minutes at a time{, reading files, running commands and spending tokens}. When one broke something, developers scrolled raw logs for about 40 minutes. I replaced the logs with one run view{ that puts the problems first}.",
      "st-outcome",
      tldrInline(),
    )}
    <div class="bento">
      ${frame({ tone: "ink", cls: "b-full fr--at fr--hook", crumb: "Sessions / Before and after", cap: "The same example run as raw log lines and as the run view. Switch between them.", tag: "Live" }, hook())}
    </div>
    <div class="at-stats">
      ${stats([
        ["40 → 6", "Minutes to triage an agent incident, raw logs against the run view"],
        ["2,500+", "Developers on the console"],
        ["$80K", "Revenue in the console's first two months, from $0"],
        ["70%", "New screens that ship without a design review"],
      ])}
      <p class="at-note">Runs on this page are example data.</p>
    </div>
  </section>`;
}

function problem(base: string) {
  return `<section class="story__sec story__x" aria-labelledby="st-problem">
    ${head(
      2,
      "Problem",
      "Hundreds of lines. <em>One call that mattered.</em>",
      "A coding agent leaves a trail of model calls, tool calls and policy checks. In a raw log they all look the same{, so a blocked force push sits between two heartbeats}. I designed for the developers running those agents{, from solo developers on the free plan to startup teams of three to twenty}.",
      "st-problem",
    )}
    <div class="bento">
      ${frame({ tone: "ink", cls: "b-full fr--at fr--atcut fr--big", crumb: "Sessions / Every agent", cap: "Every run from every coding agent lands in one list, with its cost and what went wrong." }, mediaTag(base, "armortools/list", "The sessions list: a strip of totals, then one row per agent run with its agent, cost, duration and problems"))}
    </div>
    <div class="at-brief" data-reveal="up">
      <div class="at-brief__qa">${qa("Who opens it?", "Developers running coding agents: solo on the free plan, and teams of three to twenty who pay.", 1) + qa("What was in the way?", "Frontend only. I could design with the data the API already returned, and the sessions API stored no prompts.", 2)}</div>
      <dl class="at-limits"><div><dt>0</dt><dd>Backend changes asked for</dd></div><div><dt>0</dt><dd>Shadows, enforced by a test in CI</dd></div><div><dt>4</dt><dd>Engineers shipping into the same repo</dd></div></dl>
    </div>
  </section>`;
}

function runView(base: string) {
  const filters = FILTERS.map(([k, l], i) => `<button type="button" data-sx-filter="${k}" aria-pressed="${i === 0}" data-cursor="hide">${l}<span data-sx-count="${k}"></span></button>`).join("");
  return `<section class="story__sec story__x" aria-labelledby="st-run">
    ${head(
      3,
      "The run view",
      "One run, <em>three lenses.</em>",
      "The same run reads as a chat, a tree or a timeline. Chat tells the story, tree shows what called what, and timeline shows what was slow{. One tap jumps to the first problem or the costliest turn}.",
      "st-run",
    )}
    <div class="bento">
      ${frame(
        { tone: "ink", cls: "b-full fr--at fr--sx", crumb: "Sessions / One run", cap: "Switch the lens, filter the steps, or jump straight to what went wrong. Example data in the shape of the console's fixtures.", tag: "Live" },
        `<div class="sx" data-sx>
          <div class="sx__head">
            <div><p class="sx__meta"><b>Codex CLI</b><span class="sx__dot"></span>Active now · ashu-mbp</p><p class="sx__title">02c802d7 · Oct 10, 2:22 PM</p><p class="sx__sum" data-sx-sum></p></div>
            <div class="at-seg" role="tablist" aria-label="Lens">${["Chat", "Tree", "Timeline"].map((v, i) => `<button type="button" role="tab" data-sx-view="${v.toLowerCase()}" aria-selected="${i === 0}" data-cursor="hide">${v}</button>`).join("")}</div>
          </div>
          <div class="sx__controls">
            <div class="sx__filters" role="group" aria-label="Filter steps">${filters}</div>
            <div class="sx__jumps"><button type="button" data-sx-jump="problem" data-cursor="hide">First problem</button><button type="button" data-sx-jump="cost" data-cursor="hide">Costliest turn</button></div>
          </div>
          <div class="sx__body" data-sx-body data-lenis-prevent tabindex="0" aria-label="Session steps"></div>
        </div>`,
      )}
      ${frame(
        { tone: "ink", cls: "b-full fr--at fr--close", crumb: "Sessions / Problems only", cap: "The real console on example data, filtered to problems. Every failed or blocked call says why, in its own words." },
        `<div class="at-split">
          <div class="at-zoom">
            <div class="at-zoom__in">
            ${mediaTag(base, "armortools/close-problems", "The chat lens filtered to problems: a blocked postgres query with its policy reason, then turn 2's failures, each with a reason such as timed out after 30 seconds or killed at the sandbox limit")}
            <span class="at-pin" style="left:13.2%;top:1.1%" aria-hidden="true">1</span>
            <span class="at-pin" style="left:84.5%;top:35.3%" aria-hidden="true">2</span>
            <span class="at-pin" style="left:31.5%;top:78.7%" aria-hidden="true">3</span>
          </div>
          </div>
          <ol class="at-legend at-legend--side">
            <li><b>1</b>One filter keeps only what went wrong.</li>
            <li><b>2</b>A blocked call names the policy that stopped it.</li>
            <li><b>3</b>A failed call says why: a timeout, a sandbox kill, a missing file.</li>
          </ol>
        </div>`,
      )}
    </div>
    <figure class="fr at-bleed" data-reveal="up">
      <figcaption class="at-bleed__head"><p class="fr__crumb label">Console<span>/</span><b>The real view</b></p><span class="fr__tag label">Video</span></figcaption>
      ${clip(base, "armortools/clip-lenses", "The ArmorTools session view switching from chat to tree to timeline, filtering to problems so only turn 2's failures stay, and opening the Ask pane with a summary of the run", "clip--flat")}
      <p class="at-bleed__cap">The console on example data: chat, tree, timeline, the problem filter, then Ask opening beside the run with a summary of what failed.</p>
    </figure>
  </section>`;
}

type Decision = { n: string; pick: string; reject: string; why: string; kind?: string; media: string; alt: string; crumb: string; plate?: boolean };
const DECISIONS: Decision[] = [
  {
    n: "01",
    pick: "The chat picks the chart. The API supplies the numbers.",
    reject: "Letting the model write the chart data",
    why: "A model that writes figures can invent them, and an invented number in a security console reads as fact{. With this split the worst case is the wrong chart, never a wrong figure}.",
    media: "armortools/v-chat-crop",
    alt: "Asking the chat how many tokens were used: the answer streams in with a table filled from the API",
    crumb: "Chat / Answer",
  },
  {
    n: "02",
    pick: "Analytics answers four questions.",
    reject: "An Activity tab beside them",
    why: "Sessions already owned the detail of each run{, so a second copy in Analytics would split one job across two places}.",
    media: "armortools/clip-analytics",
    alt: "The analytics page answering its four questions: overview, spend, tokens and performance",
    crumb: "Analytics / Four questions",
  },
  {
    n: "03",
    pick: "The briefing leads with what needs you.",
    reject: "The long digest page",
    why: "People read it on a phone, first thing in the morning. The old page was 4,233 px tall with the actions below the fold{; the new one is 1,856 px with every action on the first screen}.",
    kind: "Measured",
    media: "armortools/v-briefing-demo",
    alt: "The daily briefing opening from its one-line summary into the list of what needs a decision",
    crumb: "Briefing / Needs you",
  },
  {
    n: "04",
    pick: "Setup comes first, in two screens.",
    reject: "A 13-step product tour",
    why: "Nothing on the home page means anything until an agent is connected{, so home shows setup alone, and progress is saved on the server so it holds on every device}.",
    media: "armortools/p-setup",
    alt: "The setup home for a new account: install, then connect an agent",
    crumb: "Home / First run",
  },
];

function decisions(base: string) {
  const rows = DECISIONS.map(
    (d) => `<li class="dl__row">
      <div class="dl__text" data-reveal="up">
        <p class="dl__n label">Decision ${d.n}${d.kind ? `<span class="dl__kind">${d.kind}</span>` : ""}</p>
        <p class="dl__pick">${esc(d.pick)}</p>
        <p class="dl__reject"><span class="label">Rejected</span><s>${esc(d.reject)}</s></p>
        <p class="dl__why prose">${skim(d.why)}</p>
      </div>
      ${frame({ tone: "ink", cls: `dl__media fr--at fr--clip${d.plate ? " fr--plate" : ""}`, crumb: d.crumb, tag: /\/(v|clip)-/.test(d.media) ? "Video" : "" }, /\/(v|clip)-/.test(d.media) ? clip(base, d.media, d.alt, "clip--flat") : mediaTag(base, d.media, d.alt))}
    </li>`,
  ).join("");
  return `<section class="story__sec story__x" aria-labelledby="st-decisions">
    ${head(
      4,
      "Decisions",
      "Show only <em>what the API knows.</em>",
      "The redesign was frontend only, so I audited every endpoint before drawing anything. Where there was no data, the UI came out{, and where data was missing, the screen said so instead of faking it}.",
      "st-decisions",
    )}
    <ol class="dl">${rows}</ol>
  </section>`;
}

function policies(base: string) {
  const tabs = Object.keys(SHADOW).map((k, i) => `<button type="button" role="tab" data-pol="${k}" aria-selected="${i === 0}" data-cursor="hide">${esc(k)}</button>`).join("");
  return `<section class="story__sec story__x" aria-labelledby="st-policies">
    ${head(
      5,
      "Policies",
      "New rules <em>watch before they block.</em>",
      "A new policy starts in shadow. It sees every call and records what it would have done, without stopping anything{. A policy that disagrees with what is live gets a review before it can block}.",
      "st-policies",
    )}
    <div class="bento at-pol">
      ${frame(
        { tone: "ink", cls: "b-full fr--at fr--close fr--shadow", crumb: "Policies / Watching", cap: "The real policy page on example data, after a week of watching." },
        `<div class="at-split">
          <div class="at-zoom">
            <div class="at-zoom__in">
            ${mediaTag(base, "armortools/close-shadow", "Protect main, a policy watching for 7 days: watched 1,840 calls, it would have blocked 6 and held 8, with a Start enforcing button, its three rules and the calls it would have caught")}
            <span class="at-pin" style="left:1.4%;top:25.6%" aria-hidden="true">1</span>
            <span class="at-pin" style="left:44.5%;top:63.1%" aria-hidden="true">2</span>
          </div>
          </div>
          <ol class="at-legend at-legend--side">
            <li><b>1</b>A week of evidence first: what it would have blocked and held.</li>
            <li><b>2</b>Each call it would have caught, with the rule and what happened.</li>
          </ol>
        </div>`,
      )}
      ${frame(
        { tone: "ink", cls: "b-7 fr--at fr--pol at-pol__gate", crumb: "Policies / Shadow", cap: "Pick a policy in shadow and try to promote it.", tag: "Live" },
        `<div class="pol" data-pol-root>
          <div class="at-seg" role="tablist" aria-label="Policy">${tabs}</div>
          <div class="pol__card" data-pol-card></div>
        </div>`,
      )}
    </div>
  </section>`;
}

function mornings(base: string) {
  return `<section class="story__sec at-band" aria-labelledby="st-mornings">
    <div class="story__x">
      ${head(
        6,
        "Mornings",
        "Your agents ran all night. <em>Here is what needs you.</em>",
        "The daily briefing opens with one sentence about the last 24 hours, then what needs a decision{. Held actions wait in the same stack, so approving a plan is one click from the morning summary}.",
        "st-mornings",
      )}
      <div class="bento">
        ${frame({ tone: "ink", cls: "b-7 fr--at fr--clip fr--sq fr--plate", crumb: "Sidebar / Inbox", cap: "The briefing on top, held approvals under it.", tag: "Video" }, clip(base, "armortools/v-inbox", "The inbox row in the sidebar fanning out into today's briefing and two held approvals", "clip--flat"))}
        ${frame({ tone: "ink", cls: "b-5 fr--at fr--clip fr--sq fr--plate", crumb: "Email / One week", cap: "The same email slot across a week, a new header each day.", tag: "Video" }, clip(base, "armortools/v-briefing-week", "One week of the daily briefing email in one slot, the header changing day to day", "clip--flat"))}
      </div>
    </div>
    <figure class="fr at-bleed at-bleed--wide" data-reveal="up">
      <figcaption class="at-bleed__head"><p class="fr__crumb label">Intent plans<span>/</span><b>Approve</b></p><span class="fr__tag label">Video</span></figcaption>
      ${clip(base, "armortools/v-approve-wide", "Approving a held refund plan in Intent Plans", "clip--flat")}
      <p class="at-bleed__cap">A held refund plan, read and approved without leaving the page.</p>
    </figure>
  </section>`;
}

function system(base: string) {
  return `<section class="story__sec at-light" aria-labelledby="st-system">
    <div class="story__x">
      ${head(
        7,
        "Design system",
        "163 components, 427 tokens. <em>One vocabulary for people and agents.</em>",
        "I built the design system as a contract, not a reference file. Coding agents read its manifest to find an existing component before inventing one, and lint rules block values that are off the system{. The landing site, the platform and this console run on it}.",
        "st-system",
      )}
      <div class="bento">
        ${frame(
          { tone: "grey", cls: "b-8 fr--wipe", crumb: "Analytics / Both themes", cap: "Drag across to swap dark for light. Same tokens, same layout.", tag: "Live" },
          `<div class="tw" data-tw style="--x:50%">
            ${mediaTag(base, "armortools/analytics", "The analytics page in the dark theme: spend by agent and a chart")}
            <div class="tw__top">${mediaTag(base, "armortools/analytics-light", "The same analytics page in the light theme")}</div>
            <input class="tw__range" type="range" min="0" max="100" value="50" aria-label="Reveal the light theme" data-tw-range data-cursor="hide">
            <span class="tw__handle" aria-hidden="true"></span>
          </div>`,
        )}
        ${frame(
          { tone: "grey", cls: "b-4 fr--sysnum", crumb: "System / What it changed" },
          `<dl class="at-sysnum"><div><dt>70%</dt><dd>of new screens ship without a design review</dd></div><div><dt>3</dt><dd>products on one system</dd></div><div><dt>0</dt><dd>shadows: depth is a hairline and a tone step</dd></div></dl>`,
        )}
        ${frame(
          { tone: "grey", cls: "b-full fr--loop", crumb: "System / How an agent builds a screen", cap: "An illustration of the loop the AI skills follow, written for this page, not a recording." },
          `<ol class="at-loop">
            <li><span class="label">01 Ask</span><p>The skill reads the manifest before it writes anything.</p><pre class="at-code">find("status badge")
→ Badge  variant: ok · warn · bad
  use: run and policy states
  never: a raw colour for status</pre></li>
            <li><span class="label">02 Build</span><p>It builds the screen from real components and semantic tokens.</p><pre class="at-code">&lt;Badge variant="bad"&gt;Blocked&lt;/Badge&gt;
border: 1px solid var(--border-soft)
background: var(--surface-2)</pre></li>
            <li><span class="label">03 Check</span><p>The rail rejects anything off the system, with the fix.</p><pre class="at-code is-flag">box-shadow: 0 4px 12px #0003
✕ no-shadows: depth comes from
  a hairline and a tone step</pre></li>
          </ol>`,
        )}
      </div>
    </div>
  </section>`;
}

const PROCESS: [string, string, string, string][] = [
  ["01", "Audit", "Every endpoint", "Read before drawing. The sessions API stored no prompts, so the chat lens shows what ran instead of inventing bubbles."],
  ["02", "Variants", "4 layouts", "Ask AI built four ways. The inline one shipped first and came out: too much on the page."],
  ["03", "Critique", "5 rounds", "On the briefing card and modal in Figma, before the real app."],
  ["04", "Ship", "About 40", "Merged pull requests in the console, stacked so each one stays reviewable."],
];

function process(base: string) {
  return `<section class="story__sec story__x" aria-labelledby="st-process">
    ${head(
      8,
      "Process",
      "Variants in a playground. <em>Then the real app.</em>",
      "Each surface went the same way: an audit of what the API returns, variants in a dev-only playground, critique rounds, then the real app wired to real endpoints with every state{. The work shipped as stacked pull requests, so each one stayed small enough to review}.",
      "st-process",
    )}
    <ol class="at-steps">${PROCESS.map(([n, t, big, txt]) => `<li data-reveal="up"><span class="label">${n} ${t}</span><b>${big}</b><p>${txt}</p></li>`).join("")}</ol>
    <div class="bento">
      ${frame({ tone: "ink", cls: "b-7 fr--at fr--clip", crumb: "Console / Seven surfaces", cap: "Home, analytics, sessions, intent, policies, briefing and settings on one system.", tag: "Video" }, clip(base, "armortools/v-swap-crop", "Seven surfaces of the console, one cut after another", "clip--flat"))}
      ${frame({ tone: "grey", cls: "b-5 fr--pair", crumb: "Audit / Before and after", cap: "One fix from the UX audit: a blocked step marked once, in place, in the light theme." }, `<div class="at-pair"><p class="label">Before</p>${mediaTag(base, "armortools/pair-before", "Before: a blocked Read step shown only as red text under the row")}<p class="label">After</p>${mediaTag(base, "armortools/pair-after", "After: the same blocked step as a marked row with a red rule and tint")}</div>`)}
    </div>
  </section>`;
}

function close(base: string) {
  return `<section class="story__sec story__x at-last" aria-labelledby="st-results">
    ${head(
      9,
      "Results",
      "Shipped, used, <em>and paid for.</em>",
      "Home, Sessions, Analytics and Chat merged in October 2026. Policies, the briefing and onboarding kept moving after that{, on the same rule: design with the data the API already returns}.",
      "st-results",
    )}
    ${results(
      [
        { n: "40 → 6", title: "Minutes to triage an agent incident", kind: "Resume figure", text: "The run view replaced raw logs{, and it opened every enterprise demo}.", bars: [["Raw logs", 40, "40 min"], ["Run view", 6, "6 min"]] },
        { n: "2,500+", title: "Developers on the console", kind: "Resume figure", text: "Developers reading what their agents did{ and setting what those agents may do next}.", bars: [] },
        { n: "$80K", title: "Revenue in two months", kind: "ArmorIQ, public", text: "The console went from $0 to $80K in revenue in its first two months{, with me as its first designer}.", bars: [] },
      ],
      "With the ArmorIQ engineering team. I was the first designer, owned the console's design, and built much of its frontend.",
    )}
    <div class="bento at-next">
      ${frame({ tone: "ink", cls: "b-4 fr--at fr--next", crumb: "Next / What I would do", intro: qa("Where is the next big number?", "With the developers who sign up and never connect an agent. I would interview them first, then measure triage again on a fixed set of incidents.", 3) }, `<p class="at-next__note label">Research I did not get to</p>`)}
      ${frame({ tone: "ink", cls: "b-8 fr--at fr--clip", crumb: "Film / ArmorTools", cap: "The whole console in 68 seconds.", tag: "Video" }, clip(base, "armortools/v-film", "The ArmorTools film: a tour of the console from home to sessions, chat, policies and the briefing", "clip--flat"))}
    </div>
  </section>`;
}

/** Story entry point, picked up by templates/case.ts through import.meta.glob */
export function story(base: string, _p: Project) {
  /* Every reveal plays on load, not on scroll: a fast scroller or a full-page capture never meets a hidden frame */
  const html = [outcome(), problem(base), runView(base), decisions(base), policies(base), mornings(base), system(base), process(base), close(base)].join("");
  /* The page has eight stills; loading them eagerly keeps a full-page capture from showing empty frames */
  return storyRoot("armortools", html.replace(/data-reveal="(up|lines|scramble)"/g, '$& data-reveal-now').replace(/ loading="lazy"/g, ' loading="eager"'));
}
