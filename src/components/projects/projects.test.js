import React from "react"
import { render, screen } from "../../test-utils"
import Projects from "./projects"

jest.mock("./workRow", () => {
  const React = require("react")
  return function WorkRowStub() {
    return React.createElement("div", { "data-testid": "work-row-stub" })
  }
})

describe("Projects", () => {
  test("renders heading and work row region", () => {
    render(<Projects />)

    expect(screen.getByRole("heading", { name: /^projects$/i })).toBeInTheDocument()
    expect(screen.getByText(/Tap a thumbnail to learn more/i)).toBeInTheDocument()
    expect(screen.getByTestId("work-row-stub")).toBeInTheDocument()
  })
})
