const path = require("path")
const { createPages } = require("./gatsby-node")
const { PROJECTS } = require("./src/config/projects")

describe("gatsby-node createPages", () => {
  test("creates one page per project in the data model", () => {
    const createPage = jest.fn()

    createPages({ actions: { createPage } })

    expect(createPage).toHaveBeenCalledTimes(PROJECTS.length)

    const createdPaths = createPage.mock.calls.map((call) => call[0].path)
    expect(createdPaths).toEqual(
      PROJECTS.map((project) => `/projects/${project.slug}/`)
    )

    createPage.mock.calls.forEach(([page]) => {
      expect(page.component.endsWith(path.join("src", "templates", "projectCaseStudy.js"))).toBe(
        true
      )
      expect(page.context).toEqual({ slug: page.context.slug })
      expect(page.context.slug).toBeTruthy()
    })
  })
})
