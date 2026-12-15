import React from "react"
import { render, screen, waitFor } from "../test-utils"
import userEvent from "@testing-library/user-event"
import Skills from "./skills"

// Opening a skill tooltip runs floating-ui positioning, which needs
// ResizeObserver; jsdom does not provide one, so stub the no-op surface.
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
    useReducedMotion: () => false,
  }
})

describe("Skills", () => {
  test("toggling personal category shows personal heading", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    expect(
      screen.getByRole("heading", { name: /^skills$/i })
    ).toBeInTheDocument()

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
      expect(
        screen.getByRole("heading", { name: /^development$/i })
      ).toBeInTheDocument()
    })
  })

  test("search filters skills by title", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    await user.type(screen.getByLabelText(/^search skills$/i), "react")

    expect(screen.getByText("React")).toBeInTheDocument()
    expect(screen.queryByText("Gatsby.js")).not.toBeInTheDocument()
  })

  test("search filters skills by a word only in the description", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    // "handoff" appears in Figma's description, not in any title,
    // category, or tag label.
    await user.type(screen.getByLabelText(/^search skills$/i), "handoff")

    expect(screen.getByText("Figma")).toBeInTheDocument()
    expect(screen.queryByText("React")).not.toBeInTheDocument()
  })

  test("search combines with the category filter", async () => {
    const user = userEvent.setup()
    render(<Skills />)
    const searchInput = screen.getByLabelText(/^search skills$/i)

    await user.type(searchInput, "figma")
    expect(screen.getByText("Figma")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /^design$/i }))

    expect(screen.queryByText("Figma")).not.toBeInTheDocument()
    expect(screen.getByText("0 skills")).toBeInTheDocument()
  })

  test("result count updates with the search query", async () => {
    const user = userEvent.setup()
    render(<Skills />)
    const initialCountText = screen.getByText(/^\d+ skills$/).textContent

    await user.type(screen.getByLabelText(/^search skills$/i), "react")
    expect(screen.getByText("1 skill")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /^clear search$/i }))
    expect(screen.getByText(initialCountText)).toBeInTheDocument()
  })

  test("clear button resets the search query", async () => {
    const user = userEvent.setup()
    render(<Skills />)
    const searchInput = screen.getByLabelText(/^search skills$/i)

    await user.type(searchInput, "react")
    expect(screen.queryByText("CSS")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /^clear search$/i }))

    expect(searchInput).toHaveValue("")
    expect(screen.getByText("CSS")).toBeInTheDocument()
  })

  test("Escape in the search input clears the query", async () => {
    const user = userEvent.setup()
    render(<Skills />)
    const searchInput = screen.getByLabelText(/^search skills$/i)

    await user.type(searchInput, "react")
    await user.keyboard("{Escape}")

    expect(searchInput).toHaveValue("")
    expect(screen.getByText("CSS")).toBeInTheDocument()
  })

  test("empty state offers a reset for search and filters", async () => {
    const user = userEvent.setup()
    render(<Skills />)
    const searchInput = screen.getByLabelText(/^search skills$/i)

    await user.type(searchInput, "figma")
    await user.click(screen.getByRole("button", { name: /^design$/i }))

    expect(screen.getByText(/no skills match/i)).toBeInTheDocument()

    await user.click(
      screen.getByRole("button", { name: /clear search & filters/i })
    )

    expect(screen.queryByText(/no skills match/i)).not.toBeInTheDocument()
    expect(searchInput).toHaveValue("")
    // The design category is back on, so its matching skill returns too.
    expect(screen.getByText("Figma")).toBeInTheDocument()
  })

  test("mapped skill shows evidence links in its tooltip", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    await user.click(screen.getByText("React"))

    expect(screen.getByText(/used in:/i)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /^LEADS$/i })).toHaveAttribute(
      "href",
      "/projects/leads/"
    )
    expect(screen.getByRole("link", { name: /^Deepict$/i })).toHaveAttribute(
      "href",
      "/projects/deepict/"
    )
  })

  test("search hides the heading of a category with no matches", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    expect(
      screen.getByRole("heading", { name: /^design$/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: /^development$/i })
    ).toBeInTheDocument()

    // "figma" only matches skills in the design category.
    await user.type(screen.getByLabelText(/^search skills$/i), "figma")

    expect(
      screen.getByRole("heading", { name: /^design$/i })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("heading", { name: /^development$/i })
    ).not.toBeInTheDocument()
  })

  test("tag filters hide the heading of a category with no matches", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    await user.click(screen.getByRole("button", { name: /^personal$/i }))
    expect(
      screen.getByRole("heading", { name: /^personal$/i })
    ).toBeInTheDocument()

    // Personal skills are all tool or technique tagged, so disabling both
    // types empties that category while design and development keep their
    // knowledge-tagged skills.
    await user.click(screen.getByRole("button", { name: /^tool$/i }))
    await user.click(screen.getByRole("button", { name: /^technique$/i }))

    expect(
      screen.queryByRole("heading", { name: /^personal$/i })
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: /^design$/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: /^development$/i })
    ).toBeInTheDocument()
  })

  test("skill pill is a button whose pressed state tracks the pinned tooltip", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    const reactPill = screen.getByRole("button", { name: /^react$/i })
    expect(reactPill).toHaveAttribute("aria-pressed", "false")

    // Keyboard activation: focus the pill and press Enter to pin.
    reactPill.focus()
    await user.keyboard("{Enter}")

    expect(reactPill).toHaveAttribute("aria-pressed", "true")
    expect(screen.getByText(/used in:/i)).toBeInTheDocument()

    // Escape closes the pinned tooltip and keeps focus on the pill.
    await user.keyboard("{Escape}")
    expect(reactPill).toHaveAttribute("aria-pressed", "false")
    expect(reactPill).toHaveFocus()
  })

  test("filter buttons report their on/off state with aria-pressed", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    const designFilter = screen.getByRole("button", { name: /^design$/i })
    const personalFilter = screen.getByRole("button", { name: /^personal$/i })
    expect(designFilter).toHaveAttribute("aria-pressed", "true")
    expect(personalFilter).toHaveAttribute("aria-pressed", "false")

    await user.click(personalFilter)
    expect(personalFilter).toHaveAttribute("aria-pressed", "true")
  })

  test("skill without evidence shows no evidence links", async () => {
    const user = userEvent.setup()
    render(<Skills />)

    await user.click(screen.getByText("CSS"))

    expect(screen.queryByText(/used in:/i)).not.toBeInTheDocument()
    expect(screen.queryByRole("link")).not.toBeInTheDocument()
  })
})
