import React from "react"
import { render, screen } from "../test-utils"
import SectionHeading from "./sectionHeading"

describe("SectionHeading", () => {
  test("renders the eyebrow above a heading named only by the title", () => {
    render(<SectionHeading eyebrow="Work history" title="Experience" />)

    expect(
      screen.getByRole("heading", { name: "Experience" })
    ).toBeInTheDocument()

    const eyebrow = screen.getByText("Work history")
    expect(eyebrow.className).toContain("uppercase")
    expect(eyebrow.className).toContain("text-accent-hover")
  })
})
