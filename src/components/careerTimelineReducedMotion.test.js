import React from "react"
import { render, screen, fireEvent } from "../test-utils"
import CareerTimeline from "./careerTimeline"

jest.mock("framer-motion", () => {
  const React = require("react")
  const Passthrough = (tag) =>
    function MotionStub({
      children,
      initial,
      animate,
      exit,
      transition,
      whileInView,
      viewport,
      ...props
    }) {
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

describe("CareerTimeline with reduced motion", () => {
  test("disables play with an explanation while manual scrubbing still works", () => {
    render(<CareerTimeline />)

    const playButton = screen.getByRole("button", {
      name: /play career timeline/i,
    })
    expect(playButton).toBeDisabled()
    expect(playButton).toHaveAccessibleName(/play career timeline/i)
    expect(
      screen.getByText(/play is unavailable with reduced motion/i)
    ).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText(/career timeline year/i), {
      target: { value: "2019" },
    })

    expect(screen.getByLabelText(/career timeline year/i)).toHaveValue("2019")
    expect(screen.getByText(/active during 2019/i)).toBeInTheDocument()
  })
})
