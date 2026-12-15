import { render, screen } from "../test-utils"
import Notes, { Head } from "./notes"
import { NOTES, NOTES_BY_DATE_DESCENDING } from "../config/notes"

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

describe("Notes index page", () => {
  test("lists every note newest-first with link, date, summary, and tags", () => {
    render(<Notes />)

    expect(
      screen.getByRole("heading", { level: 1, name: "Notes" })
    ).toBeInTheDocument()

    NOTES_BY_DATE_DESCENDING.forEach((note) => {
      expect(screen.getByRole("link", { name: note.title })).toHaveAttribute(
        "href",
        `/notes/${note.slug}/`
      )
      expect(screen.getByText(note.summary)).toBeInTheDocument()

      const timeElement = document.querySelector(
        `time[dateTime="${note.date}"]`
      )
      expect(timeElement).toBeTruthy()

      const tags = note.tags ?? []
      tags.forEach((tag) => {
        expect(screen.getAllByText(tag).length).toBeGreaterThan(0)
      })
    })

    const noteLinks = NOTES_BY_DATE_DESCENDING.map((note) =>
      screen.getByRole("link", { name: note.title })
    )
    const renderedOrder = [...document.querySelectorAll("article a")].filter(
      (link) => link.getAttribute("href")?.startsWith("/notes/")
    )
    expect(renderedOrder.map((link) => link.getAttribute("href"))).toEqual(
      NOTES_BY_DATE_DESCENDING.map((note) => `/notes/${note.slug}/`)
    )
    expect(noteLinks).toHaveLength(NOTES.length)
  })

  test("Head renders the Writing title and description", () => {
    const { container } = render(<Head />)

    const title = findInHeadOrContainer(container, "title")
    expect(title).toHaveTextContent("Writing | Tyler Manion")

    const description = findInHeadOrContainer(
      container,
      'meta[name="description"]'
    )
    expect(description?.getAttribute("content")).toBe(
      "Notes on design systems, design tokens, and frontend performance."
    )
  })
})
