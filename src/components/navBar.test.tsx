import { fireEvent, render, screen } from "../test-utils"
import userEvent from "@testing-library/user-event"
import Navbar from "./navBar"
import { siteSections } from "../config/siteSections"

jest.mock("gatsby-plugin-image", () => {
  return {
    StaticImage: (props: { alt?: string }) => (
      <img
        alt={props.alt || "avatar"}
        data-testid="static-image"
        src="stub.jpg"
      />
    ),
  }
})

describe("Navbar", () => {
  test("renders brand, toggle, and real anchor links for each section", async () => {
    const user = userEvent.setup()
    render(<Navbar siteSections={siteSections} />)

    expect(screen.getByText("Tyler Manion")).toBeInTheDocument()

    expect(
      screen.getByRole("button", { name: /toggle navigation/i })
    ).toBeInTheDocument()

    siteSections.forEach(({ anchor, title }) => {
      const sectionLinks = screen.getAllByRole("link", { name: title })
      expect(sectionLinks.length).toBeGreaterThan(0)
      sectionLinks.forEach((link) => {
        expect(link).toHaveAttribute("href", `#${anchor}`)
      })
    })

    await user.click(screen.getByRole("link", { name: "About" }))
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "#about"
    )
  })

  test("marks only the first section current by default", () => {
    render(<Navbar siteSections={siteSections} />)

    const aboutLink = screen.getByRole("link", { name: "About" })
    expect(aboutLink).toHaveAttribute("aria-current", "true")
    expect(aboutLink.className).toContain("nav-link-active")

    const experienceLink = screen.getByRole("link", { name: "Experience" })
    expect(experienceLink).not.toHaveAttribute("aria-current")
    expect(experienceLink.className).not.toContain("nav-link-active")
  })

  test("closes the mobile menu when a section link is clicked", async () => {
    const user = userEvent.setup()
    const { container } = render(<Navbar siteSections={siteSections} />)
    const menuContent = container.querySelector("#navbarSupportedContent")
    if (!menuContent) {
      throw new Error("Expected the mobile menu content element")
    }

    expect(menuContent.className).toContain("hidden")

    await user.click(screen.getByRole("button", { name: /toggle navigation/i }))
    expect(menuContent.className).not.toContain("hidden")

    await user.click(screen.getByRole("link", { name: "Experience" }))
    expect(menuContent.className).toContain("hidden")
  })

  test("labels the primary navigation landmark", () => {
    render(<Navbar siteSections={siteSections} />)

    expect(
      screen.getByRole("navigation", { name: /primary/i })
    ).toBeInTheDocument()
  })

  test("Escape closes the mobile menu and returns focus to the toggle", async () => {
    const user = userEvent.setup()
    const { container } = render(<Navbar siteSections={siteSections} />)
    const menuContent = container.querySelector("#navbarSupportedContent")
    if (!menuContent) {
      throw new Error("Expected the mobile menu content element")
    }
    const toggleButton = screen.getByRole("button", {
      name: /toggle navigation/i,
    })

    await user.click(toggleButton)
    expect(menuContent.className).not.toContain("hidden")

    await user.keyboard("{Escape}")

    expect(menuContent.className).toContain("hidden")
    expect(toggleButton).toHaveAttribute("aria-expanded", "false")
    expect(toggleButton).toHaveFocus()
  })

  test("renders the desktop conversion rail and scroll progress bar", () => {
    render(<Navbar siteSections={siteSections} />)

    expect(
      screen.getByText(/Available for new opportunities/i)
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/tylermanion/"
    )
    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/rel1ght"
    )
    expect(screen.getByRole("link", { name: /Résumé PDF/i })).toHaveAttribute(
      "href",
      "/img/tyler-manion-resume.pdf"
    )

    const progressBar = screen.getByTestId("scroll-progress-bar")
    expect(progressBar).toBeInTheDocument()
    expect(progressBar).toHaveAttribute("aria-hidden", "true")
  })

  test("renders command palette triggers that request the palette open", async () => {
    const user = userEvent.setup()
    const handleOpenRequest = jest.fn()
    window.addEventListener("open-command-palette", handleOpenRequest)

    try {
      render(<Navbar siteSections={siteSections} />)

      const paletteTriggers = screen.getAllByRole("button", {
        name: /open command palette/i,
      })
      // One trigger for the mobile top bar and one for the desktop rail.
      expect(paletteTriggers.length).toBeGreaterThan(0)
      paletteTriggers.forEach((trigger) => {
        expect(trigger).toHaveTextContent("⌘K")
        expect(trigger).toHaveAttribute("aria-haspopup", "dialog")
      })

      const firstPaletteTrigger = paletteTriggers[0]
      if (!firstPaletteTrigger) {
        throw new Error("Expected a command palette trigger button")
      }
      await user.click(firstPaletteTrigger)
      expect(handleOpenRequest).toHaveBeenCalled()
    } finally {
      window.removeEventListener("open-command-palette", handleOpenRequest)
    }
  })

  test("renders theme toggles in the mobile bar and desktop rail that flip data-theme", async () => {
    const user = userEvent.setup()
    delete document.documentElement.dataset.theme
    window.localStorage.clear()
    render(<Navbar siteSections={siteSections} />)

    const themeToggles = screen.getAllByRole("button", {
      name: "Switch to light theme",
    })
    // One toggle for the mobile top bar and one for the desktop rail.
    expect(themeToggles).toHaveLength(2)

    const firstThemeToggle = themeToggles[0]
    if (!firstThemeToggle) {
      throw new Error("Expected a theme toggle button")
    }
    await user.click(firstThemeToggle)
    expect(document.documentElement.dataset.theme).toBe("light")
    expect(window.localStorage.getItem("portfolio-theme")).toBe("light")
    expect(
      screen.getAllByRole("button", { name: "Switch to dark theme" })
    ).toHaveLength(2)

    delete document.documentElement.dataset.theme
    window.localStorage.clear()
  })

  test("spies the section past the viewport third and advances the progress bar on scroll", () => {
    const originalScrollHeight = document.documentElement.scrollHeight
    const originalScrollY = window.scrollY
    const sectionElements = siteSections.map((section, index) => {
      const element = document.createElement("section")
      element.id = section.anchor
      Object.defineProperty(element, "offsetTop", {
        configurable: true,
        value: index * 400,
      })
      document.body.appendChild(element)
      return element
    })

    const requestAnimationFrameSpy = jest
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation((callback) => {
        callback(0)
        return 1
      })

    try {
      Object.defineProperty(document.documentElement, "scrollHeight", {
        configurable: true,
        value: 2400,
      })
      Object.defineProperty(window, "scrollY", {
        configurable: true,
        value: 0,
      })

      render(<Navbar siteSections={siteSections} />)
      expect(screen.getByTestId("scroll-progress-bar").style.transform).toBe(
        "scaleX(0)"
      )

      Object.defineProperty(window, "scrollY", {
        configurable: true,
        value: 500,
      })
      fireEvent.scroll(window)

      // Threshold is 500 + 768/3 = 756, past about (0) and experience (400)
      // but not projects (800).
      expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute(
        "aria-current",
        "true"
      )
      expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute(
        "aria-current"
      )
      const progressBar = screen.getByTestId("scroll-progress-bar")
      expect(progressBar.style.transform).toContain("scaleX(0.3")
    } finally {
      requestAnimationFrameSpy.mockRestore()
      sectionElements.forEach((element) => element.remove())
      Object.defineProperty(document.documentElement, "scrollHeight", {
        configurable: true,
        value: originalScrollHeight,
      })
      Object.defineProperty(window, "scrollY", {
        configurable: true,
        value: originalScrollY,
      })
    }
  })
})
