const fs = require("fs")
const path = require("path")
const { createPages, onPostBuild } = require("./gatsby-node")
const { PROJECTS } = require("./src/config/projects")
const { NOTES } = require("./src/config/notes")

describe("gatsby-node createPages", () => {
  test("creates one page per project in the data model", () => {
    const createPage = jest.fn()

    createPages({ actions: { createPage } })

    const projectCalls = createPage.mock.calls.filter(([page]) =>
      page.path.startsWith("/projects/")
    )
    expect(projectCalls).toHaveLength(PROJECTS.length)

    const createdPaths = projectCalls.map(([page]) => page.path)
    expect(createdPaths).toEqual(
      PROJECTS.map((project) => `/projects/${project.slug}/`)
    )

    projectCalls.forEach(([page]) => {
      expect(
        page.component.endsWith(
          path.join("src", "templates", "projectCaseStudy.tsx")
        )
      ).toBe(true)
      expect(page.context).toEqual({ slug: page.context.slug })
      expect(page.context.slug).toBeTruthy()
    })
  })

  test("creates one article page per note at /notes/<slug>/", () => {
    const createPage = jest.fn()

    createPages({ actions: { createPage } })

    const noteCalls = createPage.mock.calls.filter(([page]) =>
      page.path.startsWith("/notes/")
    )
    expect(noteCalls).toHaveLength(NOTES.length)

    expect(noteCalls.map(([page]) => page.path)).toEqual(
      NOTES.map((note) => `/notes/${note.slug}/`)
    )

    noteCalls.forEach(([page]) => {
      expect(
        page.component.endsWith(
          path.join("src", "templates", "noteArticle.tsx")
        )
      ).toBe(true)
      expect(page.context).toEqual({ slug: page.context.slug })
      expect(page.context.slug).toBeTruthy()
    })

    expect(createPage).toHaveBeenCalledTimes(PROJECTS.length + NOTES.length)
  })
})

describe("gatsby-node onPostBuild", () => {
  test("writes a public/rss.xml containing every note", () => {
    onPostBuild()

    const rssXmlPath = path.join(__dirname, "public", "rss.xml")
    expect(fs.existsSync(rssXmlPath)).toBe(true)

    const rssXml = fs.readFileSync(rssXmlPath, "utf8")
    expect(rssXml).toContain('<rss version="2.0">')
    expect(rssXml).toContain("<link>https://tylermanion.xyz/</link>")
    NOTES.forEach((note) => {
      expect(rssXml).toContain(
        `<link>https://tylermanion.xyz/notes/${note.slug}/</link>`
      )
    })
  })
})
