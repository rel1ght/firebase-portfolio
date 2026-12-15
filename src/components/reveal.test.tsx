import { render, screen } from "../test-utils"
import Reveal from "./reveal"

describe("Reveal", () => {
  test("renders children inside a motion wrapper that starts hidden", () => {
    const { container } = render(
      <Reveal>
        <p>Revealed content</p>
      </Reveal>
    )

    expect(screen.getByText("Revealed content")).toBeInTheDocument()
    const wrapper = container.firstChild
    if (!(wrapper instanceof HTMLElement)) {
      throw new Error("Expected Reveal to render an element wrapper")
    }
    // framer-motion may already be mid-animation by assertion time.
    expect(Number(wrapper.style.opacity)).toBeLessThan(0.01)
  })

  test("accepts a delay for stagger while keeping children in the DOM", () => {
    render(
      <Reveal delay={0.2}>
        <p>Staggered content</p>
      </Reveal>
    )

    expect(screen.getByText("Staggered content")).toBeInTheDocument()
  })
})
