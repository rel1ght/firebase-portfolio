import React from "react"
import { render, screen, userEvent } from "../test-utils"
import ImageCarousel from "./imageCarousel"

const SLIDE_IMAGES = ["/img/first.jpg", "/img/second.jpg", "/img/third.jpg"]

describe("ImageCarousel", () => {
  test("shows the first slide eager-loaded with a slide counter", () => {
    render(<ImageCarousel images={SLIDE_IMAGES} label="Project screenshots" />)

    const slideImage = screen.getByAltText("Project screenshots 1")
    expect(slideImage).toHaveAttribute("src", "/img/first.jpg")
    // First slide is initially visible, so it must not wait for lazy load.
    expect(slideImage).toHaveAttribute("loading", "eager")
    expect(screen.getByText("1 of 3")).toBeInTheDocument()
  })

  test("moves forward and backward between slides, wrapping at both ends", async () => {
    const user = userEvent.setup()
    render(<ImageCarousel images={SLIDE_IMAGES} label="Project screenshots" />)

    await user.click(screen.getByRole("button", { name: /next slide/i }))
    expect(screen.getByAltText("Project screenshots 2")).toBeInTheDocument()
    expect(screen.getByAltText("Project screenshots 2")).toHaveAttribute(
      "loading",
      "lazy"
    )
    expect(screen.getByText("2 of 3")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /previous slide/i }))
    await user.click(screen.getByRole("button", { name: /previous slide/i }))
    expect(screen.getByAltText("Project screenshots 3")).toBeInTheDocument()
    expect(screen.getByText("3 of 3")).toBeInTheDocument()
  })

  test("dot buttons jump to a slide and mark the active one", async () => {
    const user = userEvent.setup()
    render(<ImageCarousel images={SLIDE_IMAGES} label="Project screenshots" />)

    const thirdSlideDot = screen.getByRole("button", { name: /go to slide 3/i })
    expect(thirdSlideDot).not.toHaveAttribute("aria-current")

    await user.click(thirdSlideDot)

    expect(screen.getByAltText("Project screenshots 3")).toBeInTheDocument()
    expect(thirdSlideDot).toHaveAttribute("aria-current", "true")
  })

  test("derives slide alt text from separated filename stems", () => {
    render(
      <ImageCarousel
        images={["/img/saki-funnel.gif", "/img/plain.jpg"]}
        label="Project screenshots"
      />
    )

    expect(
      screen.getByAltText("Project screenshots 1: saki funnel")
    ).toBeInTheDocument()
  })

  test("renders nothing when there are no images", () => {
    const { container } = render(
      <ImageCarousel images={[]} label="Project screenshots" />
    )

    expect(container).toBeEmptyDOMElement()
  })
})
