import React from "react"
import { render, screen } from "../test-utils"
import FourOhFour from "./404"

jest.mock("gatsby-plugin-image", () => {
  const React = require("react")
  return {
    StaticImage: (props) => (
      <img
        alt={props.alt || "avatar"}
        data-testid="static-image"
        src="stub.jpg"
      />
    ),
  }
})

describe("FourOhFour page", () => {
  test("renders 404 message", () => {
    render(<FourOhFour />)

    expect(screen.getByRole("heading", { name: /404/i })).toBeInTheDocument()
    expect(
      screen.getByText(/Sorry, couldn't find what you were looking for/i)
    ).toBeInTheDocument()
  })
})
