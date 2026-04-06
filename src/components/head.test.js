import React from "react"
import { render, waitFor } from "../test-utils"
import Head from "./head"

describe("Head", () => {
  test("sets document title and description meta", async () => {
    render(<Head />)

    await waitFor(() => {
      expect(document.title).toBe("Tyler Manion")
    })

    const description = document.querySelector('meta[name="description"]')
    expect(description).toBeTruthy()
    expect(description.getAttribute("content")).toBe(
      "It's like a resume, but nerdier!"
    )

    const author = document.querySelector('meta[name="author"]')
    expect(author?.getAttribute("content")).toBe("Tyler Manion")
  })
})
