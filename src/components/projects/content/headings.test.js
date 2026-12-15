import React from "react"
import { render, screen } from "../../../test-utils"
import DeepictContent from "./deepictContent"
import FenceContent from "./fenceContent"

describe("case-study body headings", () => {
  test("Deepict body adds no h1 and keeps section heads at h2", () => {
    const { container } = render(<DeepictContent />)

    // The template owns the single h1; the body title is a styled p.
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument()
    expect(screen.getByText("Deepict")).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { level: 2, name: /part 1/i })
    ).toBeInTheDocument()
    expect(container.querySelectorAll("h4, h5, h6")).toHaveLength(0)
  })

  test("Fence body adds no h1 and keeps section heads at h2", () => {
    const { container } = render(<FenceContent />)

    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument()
    expect(
      screen.getByRole("heading", { level: 2, name: /the premise/i })
    ).toBeInTheDocument()
    expect(container.querySelectorAll("h4, h5, h6")).toHaveLength(0)
  })
})
