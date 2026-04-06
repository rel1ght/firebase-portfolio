import React from "react"
import { render, screen } from "../test-utils"
import Awards from "./awards"

describe("Awards", () => {
  test("renders section heading and award items", () => {
    render(<Awards />)

    expect(
      screen.getByRole("heading", { name: /awards & certifications/i })
    ).toBeInTheDocument()

    expect(screen.getByText(/IRB Certification/i)).toBeInTheDocument()
    expect(screen.getByText(/Eagle Scout Award Recipient/i)).toBeInTheDocument()
    expect(
      screen.getByText(/Scholastic State Gold Keys/i)
    ).toBeInTheDocument()
  })
})
