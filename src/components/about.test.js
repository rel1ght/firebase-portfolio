import React from "react"
import { render, screen } from "../test-utils"
import About from "./about"

jest.mock("./particles", () => () => null)

describe("About", () => {
  test("renders name, contact links, and social labels", () => {
    render(<About />)

    expect(screen.getByRole("heading", { name: /Tyler Manion/i })).toBeInTheDocument()

    expect(screen.getByRole("link", { name: /\(\s*402\s*\)\s*612-3862/ })).toHaveAttribute(
      "href",
      "tel:402-612-3862"
    )

    expect(
      screen.getByRole("link", { name: /contact@tylermanion\.xyz/i })
    ).toHaveAttribute("href", "mailto:contact@tylermanion.xyz")

    expect(screen.getByText("LinkedIn")).toBeInTheDocument()
    expect(screen.getByText("GitHub")).toBeInTheDocument()
    expect(screen.getByText("Resume")).toBeInTheDocument()
  })
})
