import fs from "fs"
import path from "path"
import { PROJECTS } from "./projects"

const STATIC_DIR = path.join(__dirname, "..", "..", "static")

describe("PROJECTS data model", () => {
  test("lists the six live projects with unique URL-safe slugs and no PAVE", () => {
    expect(PROJECTS).toHaveLength(6)

    const slugs = PROJECTS.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    slugs.forEach((slug) => {
      expect(slug).toMatch(/^[a-z0-9-]+$/)
    })
    expect(slugs).not.toContain("pave")
    expect(slugs).toEqual([
      "leads",
      "saki-dashboard",
      "deepict",
      "mountain-sky-goldens",
      "fence",
      "your-omaha",
    ])
  })

  test("every project has title, tagline, image path, and alt text; image files exist", () => {
    PROJECTS.forEach((project) => {
      expect(project.title).toBeTruthy()
      expect(project.tagline).toBeTruthy()
      expect(project.imageSrc).toMatch(/^\//)
      expect(project.imageAlt).toBeTruthy()
      expect(project.imageAlt).not.toBe("thumbnail")

      const imagePath = path.join(STATIC_DIR, project.imageSrc)
      expect(fs.existsSync(imagePath)).toBe(true)

      if (project.stack) {
        expect(Array.isArray(project.stack)).toBe(true)
        expect(project.stack.length).toBeGreaterThan(0)
      }
    })
  })
})
