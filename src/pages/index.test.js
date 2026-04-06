import React from "react"
import { render, screen, waitFor } from "../test-utils"
import Index from "./index"

jest.mock("../config/firebaseSetup", () => jest.fn())
jest.mock("../config/logrocketSetup", () => jest.fn())

jest.mock("../config/siteSections", () => {
  const React = require("react")
  return {
    siteSections: [
      {
        title: "Alpha",
        anchor: "alpha",
        component: React.createElement("div", null, "Alpha section body"),
      },
      {
        title: "Beta",
        anchor: "beta",
        component: React.createElement("div", null, "Beta section body"),
      },
    ],
  }
})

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

describe("Index page", () => {
  test("renders mocked sections and invokes analytics setup", async () => {
    const firebaseSetup = (await import("../config/firebaseSetup")).default
    const logrocketSetup = (await import("../config/logrocketSetup")).default

    render(<Index />)

    expect(screen.getByText("Alpha section body")).toBeInTheDocument()
    expect(screen.getByText("Beta section body")).toBeInTheDocument()

    expect(screen.getByRole("link", { name: "Alpha" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Beta" })).toBeInTheDocument()

    await waitFor(() => {
      expect(firebaseSetup).toHaveBeenCalled()
      expect(logrocketSetup).toHaveBeenCalled()
    })
  })
})
