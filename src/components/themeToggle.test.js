import React from "react"
import { render, screen } from "../test-utils"
import userEvent from "@testing-library/user-event"
import ThemeToggle, { THEME_STORAGE_KEY, toggleTheme } from "./themeToggle"

describe("ThemeToggle", () => {
  beforeEach(() => {
    delete document.documentElement.dataset.theme
    window.localStorage.clear()
  })

  afterEach(() => {
    delete document.documentElement.dataset.theme
    window.localStorage.clear()
    jest.restoreAllMocks()
  })

  test("defaults to dark and offers switching to the light theme", () => {
    render(<ThemeToggle />)

    const toggleButton = screen.getByRole("button", {
      name: "Switch to light theme",
    })
    expect(toggleButton).toHaveAttribute("aria-pressed", "false")
    expect(document.documentElement.dataset.theme).toBeUndefined()
  })

  test("syncs its label from a preset light data-theme", () => {
    document.documentElement.dataset.theme = "light"
    render(<ThemeToggle />)

    const toggleButton = screen.getByRole("button", {
      name: "Switch to dark theme",
    })
    expect(toggleButton).toHaveAttribute("aria-pressed", "true")
  })

  test("click flips data-theme, persists the choice, and updates the label", async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(
      screen.getByRole("button", { name: "Switch to light theme" })
    )

    expect(document.documentElement.dataset.theme).toBe("light")
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light")
    expect(
      screen.getByRole("button", { name: "Switch to dark theme" })
    ).toHaveAttribute("aria-pressed", "true")

    await user.click(
      screen.getByRole("button", { name: "Switch to dark theme" })
    )

    expect(document.documentElement.dataset.theme).toBe("dark")
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark")
    expect(
      screen.getByRole("button", { name: "Switch to light theme" })
    ).toBeInTheDocument()
  })

  test("tolerates storage failures and still flips data-theme", async () => {
    jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage unavailable")
    })
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(
      screen.getByRole("button", { name: "Switch to light theme" })
    )

    expect(document.documentElement.dataset.theme).toBe("light")
    expect(
      screen.getByRole("button", { name: "Switch to dark theme" })
    ).toBeInTheDocument()
  })

  test("toggleTheme helper flips from the current attribute", () => {
    document.documentElement.dataset.theme = "light"

    expect(toggleTheme()).toBe("dark")
    expect(document.documentElement.dataset.theme).toBe("dark")
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark")
  })
})
