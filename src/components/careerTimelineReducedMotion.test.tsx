import { render, screen, fireEvent } from "../test-utils"
import CareerTimeline from "./careerTimeline"

jest.mock("framer-motion", () => {
  const React = require("react")
  const Passthrough = (tag: string) =>
    function MotionStub({
      children,
      ...props
    }: {
      children?: React.ReactNode
      [prop: string]: unknown
    }) {
      // Framer-only props must not reach the DOM element below.
      for (const framerProp of [
        "initial",
        "animate",
        "exit",
        "transition",
        "whileInView",
        "viewport",
      ]) {
        delete props[framerProp]
      }
      return React.createElement(tag, props, children)
    }
  return {
    __esModule: true,
    motion: new Proxy(
      {},
      {
        get: (_target, property) => Passthrough(String(property)),
      }
    ),
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => children,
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
