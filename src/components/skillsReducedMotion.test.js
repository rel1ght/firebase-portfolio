import React from "react"
import { render, screen } from "../test-utils"
import Skills from "./skills"

// Same ResizeObserver stub as skills.test.js: tooltip positioning in
// jsdom needs the surface to exist.
global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
}

jest.mock("framer-motion", () => {
  const React = require("react")
  const Passthrough = (tag) =>
    function MotionStub({ children, ...props }) {
      return React.createElement(tag, props, children)
    }
  return {
    __esModule: true,
    motion: new Proxy(
      {},
      {
        get: (_, tag) => Passthrough(tag),
      }
    ),
    AnimatePresence: ({ children }) => children,
    useReducedMotion: () => true,
  }
})

describe("Skills with reduced motion", () => {
  test("renders categories and skills without motion wrappers", () => {
    render(<Skills />)

    expect(
      screen.getByRole("heading", { name: /^design$/i })
    ).toBeInTheDocument()
    expect(screen.getByText("React")).toBeInTheDocument()
    expect(screen.getByText("Figma")).toBeInTheDocument()
  })
})
