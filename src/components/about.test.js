import { render, screen } from "../test-utils"
import About from "./about"

jest.mock("./particles", () => {
  const React = require("react")
  return function ParticlesMock() {
    return React.createElement("div", { "data-testid": "particles-mock" })
  }
})

function mockMatchMedia({ isWideViewport, prefersReducedMotion }) {
  window.matchMedia = jest.fn((query) => ({
    matches: query.includes("prefers-reduced-motion")
      ? prefersReducedMotion
      : isWideViewport,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }))
}

describe("About", () => {
  afterEach(() => {
    delete window.matchMedia
  })

  test("loads particles only on wide viewports without reduced motion", async () => {
    mockMatchMedia({ isWideViewport: true, prefersReducedMotion: false })
    const wideRender = render(<About />)
    expect(await screen.findByTestId("particles-mock")).toBeInTheDocument()
    wideRender.unmount()

    mockMatchMedia({ isWideViewport: true, prefersReducedMotion: true })
    render(<About />)
    expect(screen.queryByTestId("particles-mock")).not.toBeInTheDocument()
  })

  test("renders a single h1 name, role, availability badge, and proof metrics", () => {
    const { container } = render(<About />)

    const headings = screen.getAllByRole("heading")
    expect(headings).toHaveLength(1)
    expect(headings[0].tagName).toBe("H1")
    expect(
      screen.getByRole("heading", { name: /Tyler Manion/i })
    ).toBeInTheDocument()

    expect(
      screen.getByText("UX Designer & Frontend Developer")
    ).toBeInTheDocument()

    expect(
      screen.getByText(/Available for new opportunities/i)
    ).toBeInTheDocument()

    expect(container.textContent).toContain("100+ components")
    expect(container.textContent).toContain("6 enterprise web apps")
    expect(container.textContent).toContain("90+ engineers")
    expect(container.textContent).toContain("85%")
    expect(container.textContent).toContain("15×")

    expect(container.textContent).not.toMatch(/knot untangler|ball roller/i)
    expect(screen.queryByTestId("typist-mock")).not.toBeInTheDocument()
    expect(container.querySelector("section").className).toContain(
      "min-h-screen"
    )
  })

  test("renders View projects and Download résumé CTAs", () => {
    render(<About />)

    expect(
      screen.getByRole("link", { name: /View projects/i })
    ).toHaveAttribute("href", "#projects")

    expect(
      screen.getByRole("link", { name: /Download résumé/i })
    ).toHaveAttribute("href", "/img/tyler-manion-resume.pdf")
  })

  test("keeps email visible ahead of phone, plus social links and labels", () => {
    const { container } = render(<About />)

    expect(
      screen.getByRole("link", { name: /contact@tylermanion\.xyz/i })
    ).toHaveAttribute("href", "mailto:contact@tylermanion.xyz")

    expect(screen.getByRole("link", { name: /612-3862/ })).toHaveAttribute(
      "href",
      "tel:402-612-3862"
    )

    expect(
      container.textContent.indexOf("contact@tylermanion.xyz")
    ).toBeLessThan(container.textContent.indexOf("(402) 612-3862"))

    expect(screen.getByText("LinkedIn")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/tylermanion/"
    )
    expect(screen.getByText("GitHub")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/rel1ght"
    )
    expect(screen.getByText("Résumé")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /Résumé PDF/i })).toHaveAttribute(
      "href",
      "/img/tyler-manion-resume.pdf"
    )
  })
})
