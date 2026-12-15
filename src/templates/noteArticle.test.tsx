import { render, screen } from "../test-utils"
import NoteArticle, { Head } from "./noteArticle"
import { NOTES_BY_DATE_DESCENDING, type Note } from "../config/notes"

jest.mock("gatsby", () => {
  const React = require("react")
  return {
    Link: ({
      to,
      children,
      className,
    }: {
      to: string
      children?: React.ReactNode
      className?: string
    }) => React.createElement("a", { href: to, className }, children),
  }
})

function findInHeadOrContainer(
  container: HTMLElement,
  selector: string
): Element | null {
  return (
    document.head.querySelector(selector) || container.querySelector(selector)
  )
}

function getNoteAt(index: number): Note {
  const note = NOTES_BY_DATE_DESCENDING[index]
  if (!note) {
    throw new Error(`Expected a note at index ${index}`)
  }
  return note
}

describe("NoteArticle template", () => {
  test("renders title, date, tags, body blocks, back link, and newer/older navigation", () => {
    // Middle note in newest-first order, so both neighbours exist.
    const note = getNoteAt(1)
    const newerNote = getNoteAt(0)
    const olderNote = getNoteAt(2)

    const { container } = render(
      <NoteArticle pageContext={{ slug: note.slug }} />
    )

    expect(
      screen.getByRole("heading", { level: 1, name: note.title })
    ).toBeInTheDocument()

    const article = container.querySelector("article")
    if (!article) {
      throw new Error("Expected the note article element")
    }
    const timeElement = article.querySelector(`time[dateTime="${note.date}"]`)
    expect(timeElement).toBeTruthy()
    expect(timeElement?.textContent).toBeTruthy()
    const tags = note.tags ?? []
    tags.forEach((tag) => {
      expect(screen.getAllByText(tag).length).toBeGreaterThan(0)
    })

    note.body.forEach((block) => {
      if (block.type === "list") {
        block.items.forEach((item) => {
          expect(screen.getByText(item)).toBeInTheDocument()
        })
      } else {
        expect(screen.getByText(block.text)).toBeInTheDocument()
      }
    })

    expect(screen.getByRole("link", { name: /All notes/i })).toHaveAttribute(
      "href",
      "/notes/"
    )
    expect(
      screen.getByRole("link", {
        name: new RegExp(`Newer: ${escapeRegExp(newerNote.title)}`),
      })
    ).toHaveAttribute("href", `/notes/${newerNote.slug}/`)
    expect(
      screen.getByRole("link", {
        name: new RegExp(`Older: ${escapeRegExp(olderNote.title)}`),
      })
    ).toHaveAttribute("href", `/notes/${olderNote.slug}/`)
  })

  test("newest note has no newer link", () => {
    const note = getNoteAt(0)
    const olderNote = getNoteAt(1)

    render(<NoteArticle pageContext={{ slug: note.slug }} />)

    expect(
      screen.queryByRole("link", { name: /Newer:/i })
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole("link", {
        name: new RegExp(`Older: ${escapeRegExp(olderNote.title)}`),
      })
    ).toHaveAttribute("href", `/notes/${olderNote.slug}/`)
  })

  test("Head renders per-note title and summary description", () => {
    const note = getNoteAt(0)
    const { container } = render(<Head pageContext={{ slug: note.slug }} />)

    const title = findInHeadOrContainer(container, "title")
    expect(title).toHaveTextContent(`${note.title} | Tyler Manion`)

    const description = findInHeadOrContainer(
      container,
      'meta[name="description"]'
    )
    expect(description?.getAttribute("content")).toBe(note.summary)
  })
})

// Link names contain regex-significant characters (%, ×, —) that must be
// escaped before they can match an accessible name literally.
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}
