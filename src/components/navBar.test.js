import React from "react"
import { render, screen } from "../test-utils"
import userEvent from "@testing-library/user-event"
import Navbar from "./navBar"
import { siteSections } from "../config/siteSections"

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

describe("Navbar", () => {
  test("renders brand, toggle, and nav links for each section", async () => {
    const user = userEvent.setup()
    render(<Navbar siteSections={siteSections} />)

    expect(screen.getByText("Tyler Manion")).toBeInTheDocument()

    expect(
      screen.getByRole("button", { name: /toggle navigation/i })
    ).toBeInTheDocument()

    siteSections.forEach(({ title }) => {
      expect(screen.getAllByRole("link", { name: title }).length).toBeGreaterThan(
        0
      )
    })

    const $ = require("jquery")
    await user.click(screen.getByRole("link", { name: "About" }))
    expect($).toHaveBeenCalled()
  })
})
