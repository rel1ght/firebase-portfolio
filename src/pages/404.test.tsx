import { render, screen } from "../test-utils"
import FourOhFour, { Head } from "./404"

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

jest.mock("gatsby-plugin-image", () => {
  return {
    StaticImage: (props: { alt?: string }) => (
      <img
        alt={props.alt || "avatar"}
        data-testid="static-image"
        src="stub.jpg"
      />
    ),
  }
})

function findLinkByHref(href: string): HTMLElement | undefined {
  return screen
    .getAllByRole("link")
    .find((link) => link.getAttribute("href") === href)
}

function findInHeadOrContainer(
  container: HTMLElement,
  selector: string
): Element | null {
  return (
    document.head.querySelector(selector) || container.querySelector(selector)
  )
}

describe("FourOhFour page", () => {
  test("renders one h1 with the wrong-turn message and a stale-link explanation", () => {
    render(<FourOhFour />)

    expect(screen.getByRole("main")).toBeInTheDocument()
    const headings = screen.getAllByRole("heading", { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent(/This page took a wrong turn/i)
    expect(screen.getByText(/link may be stale/i)).toBeInTheDocument()
  })

  test("renders the recovery links", () => {
    render(<FourOhFour />)

    const recoveryLinks = [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/#projects" },
      { label: "Writing", href: "/notes/" },
      { label: "Contact", href: "/#contact" },
    ]

    recoveryLinks.forEach(({ label, href }) => {
      const link = findLinkByHref(href)
      expect(link).toBeTruthy()
      expect(link).toHaveTextContent(label)
    })
  })

  test("renders the maze region with the player at the start", () => {
    render(<FourOhFour />)

    expect(
      screen.getByRole("region", {
        name: /Maze game: use arrow keys or the buttons to reach the exit/i,
      })
    ).toBeInTheDocument()
    expect(screen.getByTestId("maze-player-cell")).toHaveAttribute(
      "data-row",
      "1"
    )
    expect(screen.getByTestId("maze-player-cell")).toHaveAttribute(
      "data-column",
      "1"
    )
  })

  test("Head renders the Page not found title", () => {
    const { container } = render(<Head />)

    const title = findInHeadOrContainer(container, "title")
    expect(title).toHaveTextContent("Page not found | Tyler Manion")
  })
})
