import { render, screen } from "../test-utils"
import Skills from "./skills"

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
