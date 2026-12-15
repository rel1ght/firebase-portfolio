import { fireEvent, render, screen } from "../test-utils"
import userEvent from "@testing-library/user-event"
import { navigate } from "gatsby"
import CommandPalette from "./commandPalette"
import { PROJECTS } from "../config/projects"
import { siteSections } from "../config/siteSections"
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_HREF,
} from "../config/siteLinks"

jest.mock("gatsby", () => ({
  navigate: jest.fn(),
}))

const mockNavigate = navigate as jest.MockedFunction<typeof navigate>

function mockClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(window.navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
}

function openWithKeyboard() {
  fireEvent.keyDown(window, { key: "k", metaKey: true })
}

describe("CommandPalette", () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  afterEach(() => {
    Reflect.deleteProperty(window.navigator, "clipboard")
    Reflect.deleteProperty(document, "execCommand")
    Reflect.deleteProperty(window, "open")
    delete document.documentElement.dataset.theme
    window.localStorage.clear()
    document.body.style.overflow = ""
    window.history.pushState(null, "", window.location.pathname)
  })

  test("opens with Cmd+K and Ctrl+K, focuses the input, and locks body scroll", () => {
    render(<CommandPalette />)

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

    openWithKeyboard()

    const dialog = screen.getByRole("dialog", { name: /command palette/i })
    expect(dialog).toHaveAttribute("aria-modal", "true")
    const searchInput = screen.getByLabelText(/search commands/i)
    expect(searchInput).toHaveFocus()
    expect(searchInput).toHaveAttribute(
      "placeholder",
      expect.stringContaining("⌘K")
    )
    expect(document.body.style.overflow).toBe("hidden")

    // Ctrl+K toggles shut from the focused palette input.
    fireEvent.keyDown(searchInput, { key: "k", ctrlKey: true })
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe("")

    fireEvent.keyDown(window, { key: "k", ctrlKey: true })
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })

  test("ignores the toggle while typing in another field", () => {
    render(
      <>
        <input aria-label="External field" />
        <CommandPalette />
      </>
    )

    const externalInput = screen.getByLabelText(/external field/i)
    externalInput.focus()
    fireEvent.keyDown(externalInput, { key: "k", metaKey: true })

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  test("lists every section, project, and action with its destination href", () => {
    render(<CommandPalette />)
    openWithKeyboard()

    expect(screen.getByRole("group", { name: /sections/i })).toBeInTheDocument()
    expect(screen.getByRole("group", { name: /projects/i })).toBeInTheDocument()
    expect(screen.getByRole("group", { name: /actions/i })).toBeInTheDocument()
    expect(screen.getByText("Sections")).toBeInTheDocument()
    expect(screen.getByText("Actions")).toBeInTheDocument()

    siteSections.forEach((section) => {
      expect(
        screen.getByRole("option", { name: new RegExp(section.title, "i") })
      ).toHaveAttribute("href", `#${section.anchor}`)
    })

    PROJECTS.forEach((project) => {
      expect(
        screen.getByRole("option", { name: new RegExp(project.title, "i") })
      ).toHaveAttribute("href", `/projects/${project.slug}/`)
    })

    expect(screen.getAllByRole("option")).toHaveLength(
      siteSections.length + PROJECTS.length + 7
    )

    expect(
      screen.getByRole("option", { name: /download résumé/i })
    ).toHaveAttribute("href", RESUME_HREF)
    expect(
      screen.getByRole("option", { name: /download résumé/i })
    ).toHaveAttribute("target", "_blank")
    expect(screen.getByRole("option", { name: /linkedin/i })).toHaveAttribute(
      "href",
      LINKEDIN_URL
    )
    expect(screen.getByRole("option", { name: /github/i })).toHaveAttribute(
      "href",
      GITHUB_URL
    )
    expect(screen.getByRole("option", { name: /^email/i })).toHaveAttribute(
      "href",
      `mailto:${CONTACT_EMAIL}`
    )
    expect(
      screen.getByRole("option", { name: /copy email/i })
    ).toBeInTheDocument()
    expect(screen.getByRole("option", { name: /writing/i })).toHaveAttribute(
      "href",
      "/notes/"
    )
    expect(
      screen.getByRole("option", { name: /toggle theme/i })
    ).toBeInTheDocument()
  })

  test("Toggle theme flips data-theme, persists it, and closes the palette", async () => {
    const user = userEvent.setup()
    render(<CommandPalette />)
    openWithKeyboard()

    const searchInput = screen.getByLabelText(/search commands/i)
    await user.type(searchInput, "toggle theme")
    fireEvent.click(screen.getByRole("option", { name: /toggle theme/i }))

    expect(document.documentElement.dataset.theme).toBe("light")
    expect(window.localStorage.getItem("portfolio-theme")).toBe("light")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  test("Enter on the Writing action navigates to the notes index", async () => {
    const user = userEvent.setup()
    render(<CommandPalette />)
    openWithKeyboard()

    const searchInput = screen.getByLabelText(/search commands/i)
    await user.type(searchInput, "writing")
    fireEvent.keyDown(searchInput, { key: "Enter" })

    expect(navigate).toHaveBeenCalledWith("/notes/")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  test("filters case-insensitively by title and keywords and shows a no-match state", async () => {
    const user = userEvent.setup()
    render(<CommandPalette />)
    openWithKeyboard()

    const searchInput = screen.getByLabelText(/search commands/i)
    await user.type(searchInput, "DEEP")

    expect(screen.getByRole("option", { name: /deepict/i })).toBeInTheDocument()
    expect(
      screen.queryByRole("option", { name: /^about$/i })
    ).not.toBeInTheDocument()

    await user.clear(searchInput)
    await user.type(searchInput, "zzzznope")

    expect(screen.getByText("No matches")).toBeInTheDocument()
    expect(screen.queryAllByRole("option")).toHaveLength(0)
    expect(searchInput).not.toHaveAttribute("aria-activedescendant")
  })

  test("arrow keys move the active descendant and Enter activates a section", () => {
    render(<CommandPalette />)
    openWithKeyboard()

    const searchInput = screen.getByLabelText(/search commands/i)
    expect(searchInput).toHaveAttribute(
      "aria-activedescendant",
      "command-section-about"
    )

    fireEvent.keyDown(searchInput, { key: "ArrowDown" })
    expect(searchInput).toHaveAttribute(
      "aria-activedescendant",
      "command-section-experience"
    )
    expect(screen.getByRole("option", { name: /experience/i })).toHaveAttribute(
      "aria-selected",
      "true"
    )

    fireEvent.keyDown(searchInput, { key: "ArrowUp" })
    expect(searchInput).toHaveAttribute(
      "aria-activedescendant",
      "command-section-about"
    )

    // Wrapping from the first item lands on the last action.
    fireEvent.keyDown(searchInput, { key: "ArrowUp" })
    expect(searchInput).toHaveAttribute(
      "aria-activedescendant",
      "command-action-writing"
    )

    fireEvent.keyDown(searchInput, { key: "ArrowDown" })
    fireEvent.keyDown(searchInput, { key: "Enter" })

    expect(window.location.hash).toBe("#about")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  test("Enter on a project navigates to its case study page", async () => {
    const user = userEvent.setup()
    render(<CommandPalette />)
    openWithKeyboard()

    const searchInput = screen.getByLabelText(/search commands/i)
    await user.type(searchInput, "deepict")
    fireEvent.keyDown(searchInput, { key: "Enter" })

    expect(navigate).toHaveBeenCalledWith("/projects/deepict/")
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  test("hover sets the active item and clicking an external action opens a new tab", () => {
    window.open = jest.fn()
    render(<CommandPalette />)
    openWithKeyboard()

    const searchInput = screen.getByLabelText(/search commands/i)
    const githubOption = screen.getByRole("option", { name: /github/i })

    fireEvent.mouseOver(githubOption)
    expect(searchInput).toHaveAttribute(
      "aria-activedescendant",
      "command-action-github"
    )

    fireEvent.click(githubOption)

    expect(window.open).toHaveBeenCalledWith(
      GITHUB_URL,
      "_blank",
      "noopener,noreferrer"
    )
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  test("Escape closes the palette and returns focus to the opener", () => {
    render(
      <>
        <button type="button">Launch palette</button>
        <CommandPalette />
      </>
    )

    const launchButton = screen.getByRole("button", {
      name: /launch palette/i,
    })
    launchButton.focus()
    openWithKeyboard()

    const searchInput = screen.getByLabelText(/search commands/i)
    expect(searchInput).toHaveFocus()

    fireEvent.keyDown(searchInput, { key: "Escape" })

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(launchButton).toHaveFocus()
    expect(document.body.style.overflow).toBe("")
  })

  test("backdrop click closes, but clicks inside the panel do not", () => {
    render(<CommandPalette />)
    openWithKeyboard()

    const dialog = screen.getByRole("dialog")
    fireEvent.click(dialog)
    expect(screen.getByRole("dialog")).toBeInTheDocument()

    fireEvent.click(screen.getByTestId("command-palette-backdrop"))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  test("opens in response to the nav trigger event", () => {
    render(<CommandPalette />)

    fireEvent(window, new window.CustomEvent("open-command-palette"))

    expect(screen.getByRole("dialog")).toBeInTheDocument()
    expect(screen.getByLabelText(/search commands/i)).toHaveFocus()
  })

  // fireEvent (not userEvent) drives copy for the same reason as in
  // contact.test.js: userEvent stubs navigator.clipboard itself.
  test("Copy email copies via the Clipboard API and confirms inside the palette", async () => {
    const writeText = jest.fn().mockResolvedValue(undefined)
    mockClipboard(writeText)
    render(<CommandPalette />)
    openWithKeyboard()

    fireEvent.click(screen.getByRole("option", { name: /copy email/i }))

    expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL)
    expect(
      await screen.findByText(`Copied ${CONTACT_EMAIL} to clipboard`)
    ).toBeInTheDocument()
    // Confirmation stays in the palette instead of closing it.
    expect(screen.getByRole("dialog")).toBeInTheDocument()
  })
})
