// Single metadata + body source for Writing notes. gatsby-node.ts loads
// this file outside the webpack bundle (same as projects.ts), so bodies
// are plain block arrays
// ({ type: "p" | "h2" | "quote", text } / { type: "list", items }) instead
// of per-note JSX components: the text stays readable and editable in one
// markdown-ish place, and no MDX dependency is needed to render it.
// Metric literals below are guarded by the notes tests against metrics.ts,
// the constants Experience renders from, so a note cannot drift from the
// published numbers. This file deliberately imports nothing: like
// projects.ts it is loaded by gatsby-node outside the webpack bundle,
// where importing a sibling config triggers Node ESM-loader warnings
// in the build output.
// Dates are placeholders (Nov/Dec 2026) for Tyler to adjust.

export type NoteBodyBlock =
  | { type: "p" | "h2" | "quote"; text: string }
  | { type: "list"; items: string[] }

export interface Note {
  slug: string
  title: string
  date: string
  summary: string
  tags?: string[]
  body: NoteBodyBlock[]
}

export const NOTES: Note[] = [
  {
    slug: "smaller-bundle-faster-pipeline",
    title:
      "Cutting our frontend bundle by 85% — and speeding up the pipeline 15×",
    date: "2026-12-08",
    summary:
      "Tree-shaking, code-splitting, and custom build tooling cut our frontend bundle by 85%. Custom CI/CD pipelines and caching then made builds 15× faster.",
    tags: ["Performance", "Build tooling", "CI/CD"],
    body: [
      {
        type: "p",
        text: `Performance work usually starts with a number nobody likes. Ours was the frontend bundle: accumulated dependencies and eager loading meant every app paid for code it often never ran. So we treated the bundle like a budget and cut it by 85% — through tree-shaking, code-splitting, and custom build tooling.`,
      },
      { type: "h2", text: "Ship only what the screen needs" },
      {
        type: "p",
        text: "Tree-shaking was the first lever: making sure unused exports stayed out of the build instead of quietly riding along. Code-splitting was the second: loading code when a screen needed it, rather than asking every visitor to download everything up front. Custom build tooling tied the two together, so the wins were repeatable instead of one-off cleanups someone would undo by accident. Neither trick is exotic on its own — the value was in making both part of the normal build.",
      },
      {
        type: "list",
        items: [
          "Tree-shaking kept unused code out of the bundle.",
          "Code-splitting deferred code until a screen actually needed it.",
          "Custom build tooling made both part of the normal build, not a manual cleanup step.",
        ],
      },
      { type: "h2", text: "Then make building faster, too" },
      {
        type: "p",
        text: `A smaller bundle only helps users if the team can afford to keep it small, build after build. So the second half of the work went into the pipeline itself: custom CI/CD pipelines and caching strategies improved build pipeline speed 15×. Faster feedback loops change behavior — regressions get caught while they are cheap, and nobody dreads opening a pull request.`,
      },
      {
        type: "quote",
        text: "A performance win you cannot keep in CI is a performance win you will eventually lose.",
      },
      {
        type: "p",
        text: `The lesson I would pass on: measure first, then cut in the order that removes the most weight for the least risk, and automate the guardrails so the win survives the next hundred changes. 85% smaller and 15× faster was not one trick — it was boring, repeatable work, done in the right order.`,
      },
    ],
  },
  {
    slug: "design-token-handoff-turnaround",
    title:
      "How a Figma-to-code token system cut our design-to-dev turnaround by 40%",
    date: "2026-11-24",
    summary:
      "What changed when turnaround stopped depending on screenshots and eyeballed values: a shared Figma-to-code token system, and a 40% drop in design-to-development turnaround.",
    tags: ["Design tokens", "Figma", "Handoff", "Design systems"],
    body: [
      {
        type: "p",
        text: "When I joined biBerk as a UX designer, handoff was mostly a matter of goodwill. A design lived in Figma, and whoever built it translated spacing, color, and type by eye — or by opening the file and copying values one at a time. It worked, most of the time, right up until it did not: fixes came back as comments, values drifted between screens, and quick changes took a round trip through two tools.",
      },
      {
        type: "p",
        text: `The change that moved the needle was a Figma-to-code token system, paired with a simpler handoff workflow. Instead of shipping pictures of pixels, we shipped shared names for decisions — this color, this spacing step, this type style — that meant the same thing in the design file and in code. Design-to-development turnaround dropped by 40%.`,
      },
      { type: "h2", text: "Tokens turn values into decisions" },
      {
        type: "p",
        text: "A raw hex value is a fact; a token is a decision with a name. When a color has a name tied to its role, re-theming stops being a hundred small edits and becomes one. The same goes for spacing and typography scales: the token carries the intent, so a screen built from tokens stays consistent even when nobody is checking it pixel by pixel.",
      },
      {
        type: "p",
        text: `That distinction mattered more as the surface area grew. The system behind this work spans 100+ components across 6 enterprise web apps (more on that in a note of its own), used by 90+ engineers. Eyeballed values simply do not survive that many hands; named tokens do, because they travel.`,
      },
      { type: "h2", text: "What streamlined handoff actually looked like" },
      {
        type: "list",
        items: [
          "Designs were built from the same tokens developers consumed, so handoff stopped being a translation exercise.",
          "Review conversations shifted from “what value is this?” to “is this the right token for the job?”",
          "Visual changes that used to mean editing many screens became small, centralized token updates.",
        ],
      },
      {
        type: "p",
        text: "None of this removed judgment from either side. Designers still decide how things should look and feel, and developers still decide how to structure the implementation. Tokens just removed the busywork in between — the copying, guessing, and re-checking that ate the turnaround we got back.",
      },
      {
        type: "quote",
        text: "A token is a design decision both tools can read.",
      },
      {
        type: "p",
        text: `If your handoff feels slow, I would start here before adding process: name the decisions you are already making, share them in one place both sides trust, and let the workflow get shorter on its own. That is the whole trick behind our 40% — less translation, more design.`,
      },
    ],
  },
  {
    slug: "cross-framework-design-system-lessons",
    title: "Lessons from building a design system used by 90+ engineers",
    date: "2026-11-10",
    summary:
      "Leading a cross-framework design system across 100+ components and 6 enterprise web apps taught me that consistency is a team habit, not a component count.",
    tags: ["Design systems", "Components"],
    body: [
      {
        type: "p",
        text: `I led development of a cross-framework design system at biBerk spanning 100+ components, used in 6 enterprise web apps, and relied on by 90+ engineers. Those numbers are the résumé version. This note is about what the work actually felt like day to day, because the lessons are in the day-to-day part.`,
      },
      { type: "h2", text: "Consistency compounds — so does duplication" },
      {
        type: "p",
        text: `The goal was never “have a component library.” It was improving consistency and reducing duplicated UI logic across those apps. Anyone who has maintained several enterprise products knows the alternative: the same button, table, and form pattern rebuilt six slightly different ways, each with its own bugs. Every shared component retired a small pile of copies.`,
      },
      { type: "h2", text: "A system is a promise to other people's work" },
      {
        type: "p",
        text: `With 90+ engineers building on the system, an inconsistent or undocumented component is never a minor annoyance — it propagates. That changes how you work: breaking changes need care, naming needs to be boring and predictable, and the component is only half the product. The other half is how clearly someone else can pick it up cold.`,
      },
      {
        type: "list",
        items: [
          `Shared components improved consistency across 6 enterprise web apps.`,
          "Replacing duplicated UI logic meant each fix landed once, not six times.",
          `At 90+ engineers, clarity and predictability matter as much as the component itself.`,
        ],
      },
      {
        type: "quote",
        text: "A design system succeeds when other teams stop thinking about it — and just build.",
      },
      {
        type: "p",
        text: "Cross-framework was the constraint that shaped everything: the system had to serve apps that did not share a framework, so the shared layer had to be about design decisions and behavior, not one stack's idioms. That discipline — keep the contract stable, let implementations vary — is the part I would carry into any future system, framework or not.",
      },
      {
        type: "p",
        text: `If you are starting small, start where duplication already hurts and measure success in copies removed and consistency gained, not components shipped. 100+ was never the goal; it was what consistent work looked like after enough apps and engineers depended on it.`,
      },
    ],
  },
]

// Newest-first is derived, not hand-ordered, so adding a note in any
// position in the array above cannot silently break listing, prev/next
// navigation, or feed order.
export const NOTES_BY_DATE_DESCENDING: Note[] = [...NOTES].sort(
  (firstNote, secondNote) => secondNote.date.localeCompare(firstNote.date)
)

// Parse at noon UTC so the displayed day never shifts west of UTC.
export function formatNoteDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T12:00:00Z`))
}
