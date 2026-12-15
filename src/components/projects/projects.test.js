import React from "react"
import { render, screen } from "../../test-utils"
import Projects from "./projects"
import { PROJECTS } from "../../config/projects"

jest.mock("gatsby", () => {
  const React = require("react")
  return {
    Link: ({ to, children, className }) =>
      React.createElement("a", { href: to, className }, children),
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
    })

    expect(screen.queryByAltText("thumbnail")).not.toBeInTheDocument()
    expect(screen.queryByText(/Tap a thumbnail/i)).not.toBeInTheDocument()
  })
})
