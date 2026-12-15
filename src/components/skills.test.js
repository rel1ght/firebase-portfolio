import React from "react"
import { render, screen, waitFor } from "../test-utils"
import userEvent from "@testing-library/user-event"
import Skills from "./skills"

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
    useReducedMotion: () => false,
  }
})

describe("Skills", () => {
  test("toggling personal category shows personal heading", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    expect(screen.getByRole("heading", { name: /^skills$/i })).toBeInTheDocument()

    expect(
      screen.queryByRole("heading", { name: /^personal$/i })
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /^personal$/i }))

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: /^personal$/i })
      ).toBeInTheDocument()
    })
  })

  test("toggling a type filter updates visible content", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    await user.click(screen.getByRole("button", { name: /^tool$/i }))

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /^development$/i })).toBeInTheDocument()
    })
  })
})
