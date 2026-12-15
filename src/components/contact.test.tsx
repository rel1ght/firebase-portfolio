import { fireEvent, render, screen } from "../test-utils"
import Contact from "./contact"

function mockClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(window.navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  })
}

describe("Contact", () => {
  afterEach(() => {
    Reflect.deleteProperty(window.navigator, "clipboard")
    Reflect.deleteProperty(document, "execCommand")
  })

  test("renders heading, invitation, mailto CTA, and profile links", () => {
    const { container } = render(<Contact />)

    expect(container.querySelector("section#contact")).toBeTruthy()
    expect(screen.getByRole("heading", { name: "Contact" })).toBeInTheDocument()
    expect(screen.getByText(/glad to hear from you/i)).toBeInTheDocument()

    expect(screen.getByRole("link", { name: "Email me" })).toHaveAttribute(
      "href",
      "mailto:contact@tylermanion.xyz"
    )
    expect(
      screen.getByRole("link", { name: /contact@tylermanion\.xyz/i })
    ).toHaveAttribute("href", "mailto:contact@tylermanion.xyz")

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
  })

  // fireEvent (not userEvent) drives the copy button because
  // userEvent.setup() stubs navigator.clipboard itself, which would
  // shadow the mock and never exercise the component's own fallback.
  test("copies the email via the Clipboard API and announces it", async () => {
    const writeText = jest.fn().mockResolvedValue(undefined)
    mockClipboard(writeText)
    render(<Contact />)

    fireEvent.click(screen.getByRole("button", { name: /copy email/i }))

    expect(writeText).toHaveBeenCalledWith("contact@tylermanion.xyz")
    const liveRegion = await screen.findByText(
      /Copied contact@tylermanion\.xyz to clipboard/i
    )
    expect(liveRegion).toBeInTheDocument()
    expect(liveRegion).toHaveAttribute("aria-live", "polite")
    expect(screen.getByRole("button", { name: /copied/i })).toBeInTheDocument()
  })

  test("falls back to execCommand when the Clipboard API rejects", async () => {
    mockClipboard(jest.fn().mockRejectedValue(new Error("denied")))
    document.execCommand = jest.fn(() => true)
    render(<Contact />)

    fireEvent.click(screen.getByRole("button", { name: /copy email/i }))

    expect(
      await screen.findByText(/Copied contact@tylermanion\.xyz/i)
    ).toBeInTheDocument()
    expect(document.execCommand).toHaveBeenCalledWith("copy")
  })

  test("announces failure when every copy method fails", async () => {
    mockClipboard(jest.fn().mockRejectedValue(new Error("denied")))
    document.execCommand = jest.fn(() => false)
    render(<Contact />)

    fireEvent.click(screen.getByRole("button", { name: /copy email/i }))

    expect(await screen.findByText(/Copy failed/i)).toBeInTheDocument()
  })
})
