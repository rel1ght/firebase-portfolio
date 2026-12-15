import {
  NOTES,
  NOTES_BY_DATE_DESCENDING,
  formatNoteDate,
  type Note,
} from "./notes"
import {
  DESIGN_SYSTEM_COMPONENT_COUNT,
  ENTERPRISE_WEB_APP_COUNT,
  DESIGN_SYSTEM_ENGINEER_COUNT,
  DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION,
  FRONTEND_BUNDLE_SIZE_REDUCTION,
  BUILD_PIPELINE_SPEEDUP,
} from "./metrics"

const ALLOWED_BLOCK_TYPES = ["p", "h2", "quote", "list"]

function noteFullText(note: Note): string {
  const parts = [note.title, note.summary]
  note.body.forEach((block) => {
    if (block.type === "list") {
      parts.push(...block.items)
    } else {
      parts.push(block.text)
    }
  })
  return parts.join(" ")
}

function noteWordCount(note: Note): number {
  return noteFullText(note).split(/\s+/).filter(Boolean).length
}

describe("NOTES data model", () => {
  test("contains three notes with unique URL-safe slugs", () => {
    expect(NOTES).toHaveLength(3)

    const slugs = NOTES.map((note) => note.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    slugs.forEach((slug) => {
      expect(slug).toMatch(/^[a-z0-9-]+$/)
    })
  })

  test("every note has required fields and a valid ISO calendar date", () => {
    NOTES.forEach((note) => {
      expect(note.title).toBeTruthy()
      expect(note.summary).toBeTruthy()
      expect(Array.isArray(note.body)).toBe(true)
      expect(note.body.length).toBeGreaterThan(0)

      expect(note.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      const parsedDate = new Date(`${note.date}T12:00:00Z`)
      expect(Number.isNaN(parsedDate.getTime())).toBe(false)
      expect(parsedDate.toISOString().slice(0, 10)).toBe(note.date)

      if (note.tags) {
        expect(Array.isArray(note.tags)).toBe(true)
        note.tags.forEach((tag) => {
          expect(typeof tag).toBe("string")
          expect(tag).toBeTruthy()
        })
      }
    })
  })

  test("every body block is a renderable type with text or items", () => {
    NOTES.forEach((note) => {
      note.body.forEach((block) => {
        expect(ALLOWED_BLOCK_TYPES).toContain(block.type)
        if (block.type === "list") {
          expect(Array.isArray(block.items)).toBe(true)
          expect(block.items.length).toBeGreaterThan(0)
          block.items.forEach((item) => {
            expect(item.trim()).toBeTruthy()
          })
        } else {
          expect(block.text.trim()).toBeTruthy()
        }
      })
    })
  })

  test("each note is a short draft in the 250-450 word range (title/summary excluded slack)", () => {
    NOTES.forEach((note) => {
      const bodyWordCount = note.body
        .flatMap((block) =>
          block.type === "list" ? block.items : [block.text]
        )
        .join(" ")
        .split(/\s+/)
        .filter(Boolean).length
      expect(bodyWordCount).toBeGreaterThanOrEqual(250)
      expect(bodyWordCount).toBeLessThanOrEqual(450)
      // Full text includes title/summary, so only sanity-check it agrees.
      expect(noteWordCount(note)).toBeGreaterThan(bodyWordCount)
    })
  })

  test("metrics in each note match the published metrics source", () => {
    const bySlug = Object.fromEntries(
      NOTES.map((note) => [note.slug, noteFullText(note)])
    )

    const tokenNoteText = bySlug["design-token-handoff-turnaround"]
    expect(tokenNoteText).toContain(DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION)
    expect(tokenNoteText).toContain(DESIGN_SYSTEM_COMPONENT_COUNT)
    expect(tokenNoteText).toContain(ENTERPRISE_WEB_APP_COUNT)
    expect(tokenNoteText).toContain(DESIGN_SYSTEM_ENGINEER_COUNT)

    const bundleNoteText = bySlug["smaller-bundle-faster-pipeline"]
    expect(bundleNoteText).toContain(FRONTEND_BUNDLE_SIZE_REDUCTION)
    expect(bundleNoteText).toContain(BUILD_PIPELINE_SPEEDUP)

    const designSystemNoteText = bySlug["cross-framework-design-system-lessons"]
    expect(designSystemNoteText).toContain(DESIGN_SYSTEM_COMPONENT_COUNT)
    expect(designSystemNoteText).toContain(ENTERPRISE_WEB_APP_COUNT)
    expect(designSystemNoteText).toContain(DESIGN_SYSTEM_ENGINEER_COUNT)
  })

  test("NOTES_BY_DATE_DESCENDING is newest-first regardless of array order", () => {
    const dates = NOTES_BY_DATE_DESCENDING.map((note) => note.date)
    const sortedDates = [...dates].sort().reverse()
    expect(dates).toEqual(sortedDates)
    expect(NOTES_BY_DATE_DESCENDING).toHaveLength(NOTES.length)
  })

  test("formatNoteDate renders a long-form UTC date without day shift", () => {
    expect(formatNoteDate("2026-11-24")).toBe("November 24, 2026")
    expect(formatNoteDate("2026-12-08")).toBe("December 8, 2026")
  })
})
