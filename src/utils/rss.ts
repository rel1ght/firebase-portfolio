// Pure RSS 2.0 builder so gatsby-node's onPostBuild only has to write
// the string to public/rss.xml — escaping, date formatting, and ordering
// stay unit-testable without invoking a Gatsby build. No feed plugin is
// installed, and notes are plain data, so generating the feed here keeps
// the feed in lockstep with the same NOTES array the pages render from.
// No imports, for the same reason notes.ts has none: gatsby-node loads
// this file outside the webpack bundle, and sibling imports here surface
// as ESM-loader warnings in build output. The rss tests pin the default
// site URL to SITE_URL in siteLinks.ts so the two cannot drift apart
// silently.
const DEFAULT_SITE_URL = "https://tylermanion.xyz"

export interface RssFeedNote {
  slug: string
  title: string
  date: string
  summary: string
  tags?: string[]
}

export interface BuildRssXmlOptions {
  siteUrl?: string
  channelTitle?: string
  channelDescription?: string
  lastBuildDate?: string
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

// RFC-822 pubDate from an ISO calendar date, anchored at UTC midnight so
// the weekday/day never shifts with the build machine's timezone.
export function formatRssPubDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toUTCString()
}

export function buildRssXml(
  notes: readonly RssFeedNote[],
  options: BuildRssXmlOptions = {}
): string {
  const siteUrl = (options.siteUrl || DEFAULT_SITE_URL).replace(/\/+$/, "")
  const channelTitle = options.channelTitle || "Tyler Manion — Writing"
  const channelDescription =
    options.channelDescription ||
    "Notes on design systems, design tokens, and frontend performance."
  const lastBuildDate = options.lastBuildDate
    ? formatRssPubDate(options.lastBuildDate)
    : new Date().toUTCString()

  // The feed sorts for itself rather than trusting caller order, so a
  // hand-built note list in a test or a future caller cannot publish
  // items out of chronological order.
  const sortedNotes = [...notes].sort((firstNote, secondNote) =>
    secondNote.date.localeCompare(firstNote.date)
  )

  const itemXml = sortedNotes
    .map((note) => {
      const noteUrl = `${siteUrl}/notes/${note.slug}/`
      const categoryXml = (note.tags || [])
        .map((tag) => `      <category>${escapeXml(tag)}</category>\n`)
        .join("")
      return [
        "    <item>",
        `      <title>${escapeXml(note.title)}</title>`,
        `      <link>${escapeXml(noteUrl)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(noteUrl)}</guid>`,
        `      <pubDate>${formatRssPubDate(note.date)}</pubDate>`,
        `      <description>${escapeXml(note.summary)}</description>`,
        categoryXml ? categoryXml.trimEnd() : "",
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n")
    })
    .join("\n")

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "  <channel>",
    `    <title>${escapeXml(channelTitle)}</title>`,
    `    <link>${escapeXml(siteUrl)}/</link>`,
    `    <description>${escapeXml(channelDescription)}</description>`,
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    itemXml,
    "  </channel>",
    "</rss>",
    "",
  ]
    .filter((line) => line !== "")
    .join("\n")
}
