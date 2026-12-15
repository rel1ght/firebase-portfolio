import React from "react"
import { render, screen } from "../test-utils"
import Footer from "./footer"

describe("Footer", () => {
  test("links to the Writing index alongside back-to-top", () => {
    render(<Footer />)

    expect(screen.getByRole("link", { name: "Writing" })).toHaveAttribute(
      "href",
      "/notes/"
    )
    expect(screen.getByRole("link", { name: "Back to top" })).toHaveAttribute(
      "href",
      "#about"
    )
  })
})
