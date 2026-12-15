import { render, screen, within } from "../test-utils"
import Experience from "./experience"
import {
  DESIGN_SYSTEM_COMPONENT_COUNT,
  ENTERPRISE_WEB_APP_COUNT,
  DESIGN_SYSTEM_ENGINEER_COUNT,
  DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION,
  FRONTEND_BUNDLE_SIZE_REDUCTION,
  BUILD_PIPELINE_SPEEDUP,
  BILLING_TOOLS_MONTHLY_USER_COUNT,
} from "../config/metrics"

describe("Experience", () => {
  test("shows the employer wordmark row in the section header", () => {
    render(<Experience />)

    expect(
      screen.getByText("biBerk · HTI Labs · University of Nebraska Omaha")
    ).toBeInTheDocument()
  })

  test("trims biBerk to seven bullets with every quantified metric retained", () => {
    const { container } = render(<Experience />)
    const articles = container.querySelectorAll("article")
    const biBerkArticle = articles[0]
    if (!biBerkArticle) {
      throw new Error("Expected the biBerk experience article")
    }

    expect(within(biBerkArticle).getAllByRole("listitem")).toHaveLength(7)

    const biBerkText = biBerkArticle.textContent
    expect(biBerkText).toContain(`${DESIGN_SYSTEM_COMPONENT_COUNT} components`)
    expect(biBerkText).toContain(
      `${ENTERPRISE_WEB_APP_COUNT} enterprise web apps`
    )
    expect(biBerkText).toContain(`${DESIGN_SYSTEM_ENGINEER_COUNT} engineers`)
    expect(biBerkText).toContain(
      `by ${DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION}`
    )
    expect(biBerkText).toContain(`by ${FRONTEND_BUNDLE_SIZE_REDUCTION}`)
    expect(biBerkText).toContain(BUILD_PIPELINE_SPEEDUP)
    expect(biBerkText).toContain(
      `${BILLING_TOOLS_MONTHLY_USER_COUNT} monthly users`
    )

    // Generic bullets trimmed in Stage 6 stay gone.
    expect(biBerkText).not.toContain("Maintained a pulse")
    expect(biBerkText).not.toContain("logomark")
  })

  test("leaves the HTI Labs and College of Education entries untouched", () => {
    const { container } = render(<Experience />)
    const articles = container.querySelectorAll("article")

    expect(articles).toHaveLength(3)
    const htiLabsArticle = articles[1]
    const collegeOfEdArticle = articles[2]
    if (!htiLabsArticle || !collegeOfEdArticle) {
      throw new Error("Expected three experience articles")
    }
    expect(within(htiLabsArticle).getAllByRole("listitem")).toHaveLength(9)
    expect(within(collegeOfEdArticle).getAllByRole("listitem")).toHaveLength(5)
  })
})
