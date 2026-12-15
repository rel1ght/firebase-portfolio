import React from "react"
import { render, screen } from "../test-utils"
import ProofStrip from "./proofStrip"
import {
  PROOF_STATS,
  DESIGN_SYSTEM_COMPONENT_COUNT,
  DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION,
  FRONTEND_BUNDLE_SIZE_REDUCTION,
  BUILD_PIPELINE_SPEEDUP,
  BILLING_TOOLS_MONTHLY_USER_COUNT,
} from "../config/metrics"

describe("ProofStrip", () => {
  test("renders 4-6 stats from the shared metrics source", () => {
    const { container } = render(<ProofStrip />)

    expect(PROOF_STATS.length).toBeGreaterThanOrEqual(4)
    expect(PROOF_STATS.length).toBeLessThanOrEqual(6)

    PROOF_STATS.forEach((stat) => {
      expect(screen.getByText(stat.value)).toBeInTheDocument()
      expect(screen.getByText(stat.label)).toBeInTheDocument()
    })

    // Each stat is a term/definition pair, and stats are text, not images.
    expect(container.querySelectorAll("dt")).toHaveLength(PROOF_STATS.length)
    expect(container.querySelectorAll("dd")).toHaveLength(PROOF_STATS.length)
    expect(container.querySelectorAll("img")).toHaveLength(0)
  })

  test("derives every value from the same constants as the Experience bullets", () => {
    render(<ProofStrip />)

    expect(screen.getByText(DESIGN_SYSTEM_COMPONENT_COUNT)).toBeInTheDocument()
    expect(
      screen.getByText(`-${DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION}`)
    ).toBeInTheDocument()
    expect(
      screen.getByText(`-${FRONTEND_BUNDLE_SIZE_REDUCTION}`)
    ).toBeInTheDocument()
    expect(screen.getByText(BUILD_PIPELINE_SPEEDUP)).toBeInTheDocument()
    expect(
      screen.getByText(BILLING_TOOLS_MONTHLY_USER_COUNT)
    ).toBeInTheDocument()
  })

  test("styles the band with raised surface, rounded theme, and token values", () => {
    const { container } = render(<ProofStrip />)

    const band = container.querySelector(".bg-surface-raised")
    expect(band).not.toBeNull()
    expect(band.className).toContain("rounded-theme")

    // Two columns on mobile so stats wrap instead of overflowing.
    expect(container.querySelector("dl").className).toContain("grid-cols-2")

    const firstValue = container.querySelector("dd")
    expect(firstValue.className).toContain("text-accent-hover")
  })
})
