import React from "react"
import { render, screen } from "../test-utils"
import Reveal from "./reveal"

// framer-motion caches the reduced-motion preference at first use per
// module registry, so this scenario lives in its own test file.
beforeAll(() => {
  window.matchMedia = jest.fn((query) => ({
    matches: query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }))
})

afterAll(() => {
  delete window.matchMedia
})

describe("Reveal with reduced motion", () => {
  test("renders a plain wrapper with no hidden initial state", () => {
    const { container } = render(
      <Reveal>
        <p>Calm content</p>
      </Reveal>
    )

    expect(screen.getByText("Calm content")).toBeInTheDocument()
    expect(container.firstChild.tagName).toBe("DIV")
    expect(container.firstChild.style.opacity).toBe("")
  })
})
