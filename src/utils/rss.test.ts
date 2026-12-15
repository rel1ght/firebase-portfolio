import { buildRssXml, escapeXml, formatRssPubDate } from "./rss"
import { NOTES } from "../config/notes"
import { SITE_URL } from "../config/siteLinks"

const SYNTHETIC_NOTES = [
  {
    slug: "older-note",
    title: "Older & <bolder>",
    date: "2026-01-05",
    summary: "A \"quoted\" summary with 'apostrophes' & symbols <>",
    tags: ["Design & tokens"],
    body: [],
  },
  {
    slug: "newer-note",
    title: "Newer note",
    date: "2026-11-10",
    summary: "The newest summary",
    body: [],
  },
]

describe("rss utils", () => {
  test("escapeXml escapes all five XML metacharacters", () => {
    expect(escapeXml(`A & B <C> "D" 'E'`)).toBe(
      "A &amp; B &lt;C&gt; &quot;D&quot; &apos;E&apos;"
    )
  })

  test("formatRssPubDate renders RFC-822 at UTC midnight", () => {
    expect(formatRssPubDate("2026-11-10")).toBe("Tue, 10 Nov 2026 00:00:00 GMT")
    expect(formatRssPubDate("2026-01-05")).toBe("Mon, 05 Jan 2026 00:00:00 GMT")
  })

  test("buildRssXml emits a valid channel with escaped, newest-first items", () => {
    const rssXml = buildRssXml(SYNTHETIC_NOTES, {
      siteUrl: "https://example.com/",
      lastBuildDate: "2026-12-14",
    })

    expect(rssXml).toContain('<?xml version="1.0" encoding="UTF-8"?>')
    expect(rssXml).toContain('<rss version="2.0">')
    expect(rssXml).toContain("<title>Tyler Manion — Writing</title>")
    expect(rssXml).toContain("<link>https://example.com/</link>")
    expect(rssXml).toContain(
      "<lastBuildDate>Mon, 14 Dec 2026 00:00:00 GMT</lastBuildDate>"
    )

    expect(rssXml).toContain("<title>Older &amp; &lt;bolder&gt;</title>")
    expect(rssXml).not.toContain("<title>Older & <bolder></title>")
    expect(rssXml).toContain(
      "<description>A &quot;quoted&quot; summary with &apos;apostrophes&apos; &amp; symbols &lt;&gt;</description>"
    )
    expect(rssXml).toContain("<category>Design &amp; tokens</category>")

    expect(rssXml).toContain(
      "<link>https://example.com/notes/newer-note/</link>"
    )
    expect(rssXml).toContain(
      '<guid isPermaLink="true">https://example.com/notes/older-note/</guid>'
    )
    expect(rssXml).toContain("<pubDate>Tue, 10 Nov 2026 00:00:00 GMT</pubDate>")

    // Newest-first even though the input listed the older note first.
    expect(rssXml.indexOf("newer-note")).toBeLessThan(
      rssXml.indexOf("older-note")
    )
  })

  test("buildRssXml publishes every real note with its canonical URL", () => {
    const rssXml = buildRssXml(NOTES, { lastBuildDate: "2026-12-14" })

    // The builder's default site URL must stay identical to the shared
    // SITE_URL siteHead publishes, since it cannot import it (see rss.ts).
    expect(rssXml).toContain(`<link>${SITE_URL}/</link>`)
    NOTES.forEach((note) => {
      expect(rssXml).toContain(`<link>${SITE_URL}/notes/${note.slug}/</link>`)
      expect(rssXml).toContain(`<title>${note.title}</title>`)
      expect(rssXml).toContain(
        `<pubDate>${formatRssPubDate(note.date)}</pubDate>`
      )
    })
    expect(rssXml.match(/<item>/g)).toHaveLength(NOTES.length)
  })
})
