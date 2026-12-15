import React from "react"
import { render, screen } from "../test-utils"
import Index from "./index"

jest.mock("../config/siteSections", () => {
  const React = require("react")
  return {
    siteSections: [
      {
        title: "Alpha",
        anchor: "alpha",
        component: React.createElement("div", null, "Alpha section body"),
      },
      {
        title: "Beta",
        anchor: "beta",
        component: React.createElement("div", null, "Beta section body"),
      },
    ],
  }
})

jest.mock("gatsby-plugin-image", () => {
  const React = require("react")
  return {
    StaticImage: (props) => (
      <img
        alt={props.alt || "avatar"}
        data-testid="static-image"
        src="stub.jpg"
      />
    ),
  }
})

describe("Index page", () => {
  test("renders mocked sections", () => {
    render(<Index />)

    expect(screen.getByText("Alpha section body")).toBeInTheDocument()
    expect(screen.getByText("Beta section body")).toBeInTheDocument()

    expect(screen.getByRole("link", { name: "Alpha" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Alpha" })).toHaveAttribute(
      "href",
      "#alpha"
    )
    expect(screen.getByRole("link", { name: "Beta" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Beta" })).toHaveAttribute(
      "href",
      "#beta"
    )
  })

  test("renders a skip link first and wraps sections in a main landmark", () => {
    const { container } = render(<Index />)

    const skipLink = screen.getByRole("link", { name: /skip to content/i })
    expect(skipLink).toHaveAttribute("href", "#main")
    // First anchor in the document, ahead of the nav brand link.
    expect(container.querySelector("a")).toBe(skipLink)

    const mainLandmark = screen.getByRole("main")
    expect(mainLandmark).toHaveAttribute("id", "main")
    expect(mainLandmark).toHaveAttribute("tabindex", "-1")
    expect(mainLandmark).toContainElement(screen.getByText("Alpha section body"))
    // The footer stays outside main so it keeps its contentinfo role.
    expect(mainLandmark).not.toContainElement(
      screen.getByText(/Built with Gatsby/)
    )
  })

  test("renders the proof strip after the first section only", () => {
    const { container } = render(<Index />)

    expect(screen.getByText("100+")).toBeInTheDocument()

    const pageText = container.textContent
    expect(pageText.indexOf("Alpha section body")).toBeLessThan(
      pageText.indexOf("100+")
    )
    expect(pageText.indexOf("100+")).toBeLessThan(
      pageText.indexOf("Beta section body")
    )
  })

  test("renders the footer colophon after the last section", () => {
    const { container } = render(<Index />)

    expect(
      screen.getByText(/Built with Gatsby, React & Tailwind CSS/)
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Back to top" })).toHaveAttribute(
      "href",
      "#about"
    )

    const pageText = container.textContent
    expect(pageText.indexOf("Beta section body")).toBeLessThan(
      pageText.indexOf("Built with Gatsby")
    )
    // Dividers only sit between sections, never after the footer.
    expect(container.querySelectorAll("hr")).toHaveLength(1)
  })
})
