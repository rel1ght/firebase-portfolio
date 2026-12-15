import { render, screen } from "../../test-utils"
import Projects from "./projects"
import { PROJECTS } from "../../config/projects"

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

describe("Projects", () => {
  test("renders a focusable link card per project with title, outcome, and meaningful alt text", () => {
    render(<Projects />)

    expect(
      screen.getByRole("heading", { name: /^projects$/i })
    ).toBeInTheDocument()

    const projectLinks = screen.getAllByRole("link")
    expect(projectLinks).toHaveLength(PROJECTS.length)

    PROJECTS.forEach((project) => {
      expect(
        screen.getByRole("link", { name: new RegExp(project.title, "i") })
      ).toHaveAttribute("href", `/projects/${project.slug}/`)
      expect(
        screen.getByRole("heading", { name: project.title })
      ).toBeInTheDocument()
      if (project.outcome) {
        expect(screen.getByText(project.outcome)).toBeInTheDocument()
      }
      expect(screen.getByAltText(project.imageAlt)).toBeInTheDocument()
      // Card thumbnails go through the Gatsby image pipeline, not the
      // raw static/ copy referenced by project.imageSrc.
      expect(screen.getByAltText(project.imageAlt)).toHaveAttribute(
        "src",
        expect.stringContaining("assets/projects/")
      )
    })

    expect(screen.queryByAltText("thumbnail")).not.toBeInTheDocument()
    expect(screen.queryByText(/Tap a thumbnail/i)).not.toBeInTheDocument()
  })
})
