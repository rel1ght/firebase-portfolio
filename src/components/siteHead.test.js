import React from "react"
import { render } from "../test-utils"
import { SiteHead } from "./siteHead"

function inHeadOrBody(container, selector) {
  return (
    document.head.querySelector(selector) || container.querySelector(selector)
  )
}

describe("SiteHead", () => {
  test("renders title, description meta, author, and font stylesheets", () => {
    const { container } = render(<SiteHead />)

    const title = inHeadOrBody(container, "title")
    expect(title).toBeTruthy()
    expect(title).toHaveTextContent("Tyler Manion")

    const description = inHeadOrBody(container, 'meta[name="description"]')
    expect(description).toBeTruthy()
    expect(description.getAttribute("content")).toBe(
      "It's like a resume, but nerdier!"
    )

    const author = inHeadOrBody(container, 'meta[name="author"]')
    expect(author?.getAttribute("content")).toBe("Tyler Manion")

    const sheets = [
      ...document.head.querySelectorAll('link[rel="stylesheet"]'),
      ...container.querySelectorAll('link[rel="stylesheet"]'),
    ]
    // Only the families the design tokens reference (Muli + Rambla) load.
    expect(sheets).toHaveLength(1)
    const fontHref = sheets[0].getAttribute("href") || ""
    expect(fontHref).toContain("fonts.googleapis.com")
    expect(fontHref).toContain("Muli")
    expect(fontHref).toContain("Rambla")
    expect(fontHref).toContain("display=swap")
    expect(fontHref).not.toContain("Saira")
    expect(fontHref).not.toContain("Neuton")
    expect(fontHref).not.toContain("Noto")
    expect(fontHref).not.toContain("rawgit")

    const preconnectHrefs = [
      ...document.head.querySelectorAll('link[rel="preconnect"]'),
      ...container.querySelectorAll('link[rel="preconnect"]'),
    ].map((l) => l.getAttribute("href"))
    expect(preconnectHrefs).toContain("https://fonts.googleapis.com")
    expect(preconnectHrefs).toContain("https://fonts.gstatic.com")

    const icon = inHeadOrBody(container, 'link[rel="icon"]')
    expect(icon?.getAttribute("href")).toBe("/favicon.ico")
  })

  test("renders per-page title and description when props are provided", () => {
    const { container } = render(
      <SiteHead
        title="Deepict"
        description="Working prototype published at deepict.xyz"
      />
    )

    const title = inHeadOrBody(container, "title")
    expect(title).toHaveTextContent("Deepict | Tyler Manion")

    const description = inHeadOrBody(container, 'meta[name="description"]')
    expect(description.getAttribute("content")).toBe(
      "Working prototype published at deepict.xyz"
    )
  })
})
