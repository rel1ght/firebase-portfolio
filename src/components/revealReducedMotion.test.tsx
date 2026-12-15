import { render, screen, stubMatchMedia, unstubMatchMedia } from "../test-utils"
import Reveal from "./reveal"

// framer-motion caches the reduced-motion preference at first use per
// module registry, so this scenario lives in its own test file.
beforeAll(() => {
  stubMatchMedia((query) => query.includes("prefers-reduced-motion"))
})

afterAll(() => {
  unstubMatchMedia()
})

describe("Reveal with reduced motion", () => {
  test("renders a plain wrapper with no hidden initial state", () => {
    const { container } = render(
      <Reveal>
        <p>Calm content</p>
      </Reveal>
    )

    expect(screen.getByText("Calm content")).toBeInTheDocument()
    const wrapper = container.firstChild
    if (!(wrapper instanceof HTMLElement)) {
      throw new Error("Expected Reveal to render an element wrapper")
    }
    expect(wrapper.tagName).toBe("DIV")
    expect(wrapper.style.opacity).toBe("")
  })
})
