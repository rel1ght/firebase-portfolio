import React from "react"
import { render, screen } from "../test-utils"
import FourOhFour from "./404"

jest.mock("../config/firebaseSetup", () => jest.fn())

jest.mock("gatsby-plugin-image", () => {
  const React = require("react")
  return {
    StaticImage: (props) => (
      <img alt={props.alt || "avatar"} data-testid="static-image" src="stub.jpg" />
    ),
  }
})

jest.mock("jquery", () => {
  const $ = jest.fn(() => ({
    collapse: jest.fn(),
  }))
  $.fn = { extend: jest.fn() }
  return $
})

jest.mock("react-scroll", () => {
  const React = require("react")
  return {
    Link: React.forwardRef(function ScrollLink(
      { children, onClick, to, className, ...rest },
      ref
    ) {
      return (
        <a
          ref={ref}
          href={`#${to}`}
          onClick={onClick}
          className={className}
          {...rest}
        >
          {children}
        </a>
      )
    }),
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
