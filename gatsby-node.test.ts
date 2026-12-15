import fs from "fs"
import path from "path"
import { createPages, onPostBuild } from "./gatsby-node"
import { PROJECTS } from "./src/config/projects"
import { NOTES } from "./src/config/notes"

interface CreatedPage {
  path: string
  component: string
  context: { slug: string }
}

// GatsbyNode types these APIs as optional three-argument functions;
// the implementations here only read the first argument, so the
// helpers supply the rest.
function runCreatePages(createPage: jest.Mock<void, [CreatedPage]>): void {
  if (!createPages) {
    throw new Error("gatsby-node must export createPages")
  }
  createPages(
    {
      actions: { createPage },
    } as unknown as Parameters<typeof createPages>[0],
    {} as Parameters<typeof createPages>[1],
    () => {}
  )
}

function runOnPostBuild(): void {
  if (!onPostBuild) {
    throw new Error("gatsby-node must export onPostBuild")
  }
  onPostBuild(
    {} as Parameters<typeof onPostBuild>[0],
    {} as Parameters<typeof onPostBuild>[1],
    () => {}
  )
}

describe("gatsby-node createPages", () => {
  test("creates one page per project in the data model", () => {
    const createPage = jest.fn<void, [CreatedPage]>()
    // Only actions.createPage is exercised here, so the remaining
    // CreatePagesArgs fields are stubbed with a cast in the helper.
    runCreatePages(createPage)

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
    const createPage = jest.fn<void, [CreatedPage]>()
    runCreatePages(createPage)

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
    runOnPostBuild()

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
