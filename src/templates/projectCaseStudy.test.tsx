import { render, screen } from "../test-utils"
import ProjectCaseStudy, { Head } from "./projectCaseStudy"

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
    StaticImage: (props: {
      alt: string
      src: string
      loading?: "eager" | "lazy"
    }) => <img alt={props.alt} src={props.src} loading={props.loading} />,
  }
})

jest.mock("../components/projects/projectContent", () => {
  const React = require("react")
  const stub = (label: string) =>
    function StubContent() {
      return React.createElement("div", null, `${label} case study body`)
    }
  return {
    PROJECT_CONTENT_BY_SLUG: {
      leads: stub("LEADS"),
      "saki-dashboard": stub("Omaha SAKI Dashboard"),
      deepict: stub("Deepict"),
      "mountain-sky-goldens": stub("Mountain Sky Goldens"),
      fence: stub("Fence"),
      "your-omaha": stub("Your Omaha"),
    },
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

describe("ProjectCaseStudy template", () => {
  test("renders title, tagline, role/stack/outcome strip, body, and prev/next/back links", () => {
    render(<ProjectCaseStudy pageContext={{ slug: "deepict" }} />)

    expect(screen.getByRole("heading", { name: "Deepict" })).toBeInTheDocument()
    expect(
      screen.getByText("A way to find new meaning in familiar photos")
    ).toBeInTheDocument()
    expect(screen.getByText("Role")).toBeInTheDocument()
    expect(
      screen.getByText("Concept, business plan, and prototype development")
    ).toBeInTheDocument()
    expect(screen.getByText("Stack")).toBeInTheDocument()
    expect(
      screen.getByText(/React, Ionic, Firebase, TravisCI/)
    ).toBeInTheDocument()
    expect(screen.getByText("Outcome")).toBeInTheDocument()
    expect(
      screen.getByText("Working prototype published at deepict.xyz")
    ).toBeInTheDocument()
    expect(screen.getByAltText("Deepict project preview")).toBeInTheDocument()
    // Hero image is above the fold on its page, unlike card thumbnails.
    expect(screen.getByAltText("Deepict project preview")).toHaveAttribute(
      "loading",
      "eager"
    )
    expect(screen.getByText("Deepict case study body")).toBeInTheDocument()

    expect(
      screen.getByRole("link", { name: /Back to projects/i })
    ).toHaveAttribute("href", "/#projects")
    expect(
      screen.getByRole("link", { name: /Previous: Omaha SAKI Dashboard/i })
    ).toHaveAttribute("href", "/projects/saki-dashboard/")
    expect(
      screen.getByRole("link", { name: /Next: Mountain Sky Goldens/i })
    ).toHaveAttribute("href", "/projects/mountain-sky-goldens/")
  })

  test("first project has no previous link and absent fields are omitted from the strip", () => {
    render(<ProjectCaseStudy pageContext={{ slug: "leads" }} />)

    expect(
      screen.queryByRole("link", { name: /Previous:/i })
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /Next: Omaha SAKI Dashboard/i })
    ).toHaveAttribute("href", "/projects/saki-dashboard/")
  })

  test("project without a stack omits the stack term but keeps role and outcome", () => {
    render(<ProjectCaseStudy pageContext={{ slug: "fence" }} />)

    expect(screen.queryByText("Stack")).not.toBeInTheDocument()
    expect(screen.getByText("Role")).toBeInTheDocument()
    expect(screen.getByText("UX/UI design case study")).toBeInTheDocument()
    expect(
      screen.getByText(
        "Full design process documented in the Fence Case Study report"
      )
    ).toBeInTheDocument()
    expect(screen.getByText("Fence case study body")).toBeInTheDocument()
  })

  test("Head renders per-project title and description", () => {
    const { container } = render(<Head pageContext={{ slug: "deepict" }} />)

    const title = findInHeadOrContainer(container, "title")
    expect(title).toHaveTextContent("Deepict | Tyler Manion")

    const description = findInHeadOrContainer(
      container,
      'meta[name="description"]'
    )
    expect(description?.getAttribute("content")).toBe(
      "Working prototype published at deepict.xyz"
    )
  })
})
