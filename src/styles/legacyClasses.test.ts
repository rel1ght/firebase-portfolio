import fs from "fs"
import path from "path"

// Distinctive legacy class names from the retired resume.css stylesheet;
// standalone color words are checked separately inside className strings
// because the same words appear in ordinary prose.
const LEGACY_TOKENS = [
  "text-primary",
  "bg-primary",
  "flex-bg-primary",
  "orange-bg",
  "blue-bg",
  "green-bg",
  "gray-bg",
  "p-lg-5",
  "mb-lg-5",
  "mt-n5",
  "resume-section",
  "resume-item",
  "seperator",
  "workThumbnail",
  "workContentWrapper",
  "workContentBody",
  "slider-contain",
  "striped-background",
  "hoverShadow",
  "hoverLift",
  "hoverExtraShadow",
  "clickPressDown",
  "aquainted-button",
  "cursor-regular",
  "subheading",
  "social-icons",
  "is-current",
  "particlesCanvas",
  "particles-container",
  "interiorExpandedContent",
  "btn-xs",
  "btn-group-xs",
  "img-profile",
  "js-scroll-trigger",
  "fa-ul",
  "text-subtitle",
]

const LEGACY_COLOR_WORDS = ["orange", "green", "blue", "gray"]

const SCAN_DIRS = ["src/components", "src/pages", "src/templates"]

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function collectSourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      return collectSourceFiles(entryPath)
    }
    return /\.(ts|tsx)$/.test(entry.name) && !entry.name.includes(".test.")
      ? [entryPath]
      : []
  })
}

function extractClassNameValues(sourceText: string): string[] {
  return [
    ...sourceText.matchAll(/className="([^"]*)"/g),
    ...sourceText.matchAll(/className=\{`([^`]*)`\}/g),
  ].flatMap((match) => (match[1] ? [match[1]] : []))
}

describe("legacy stylesheet classes", () => {
  test("no component, page, or template uses a retired resume.css class", () => {
    const sourceFiles = SCAN_DIRS.flatMap((dir) =>
      collectSourceFiles(path.join(process.cwd(), dir))
    )
    expect(sourceFiles.length).toBeGreaterThan(0)

    const violations: string[] = []
    sourceFiles.forEach((filePath) => {
      const sourceText = fs.readFileSync(filePath, "utf8")
      LEGACY_TOKENS.forEach((token) => {
        if (new RegExp(`\\b${escapeRegExp(token)}\\b`).test(sourceText)) {
          violations.push(`${filePath}: ${token}`)
        }
      })
      extractClassNameValues(sourceText).forEach((classNameValue) => {
        LEGACY_COLOR_WORDS.forEach((colorWord) => {
          if (
            new RegExp(`\\b${colorWord}\\b`).test(classNameValue) &&
            !violations.includes(`${filePath}: ${colorWord}`)
          ) {
            violations.push(`${filePath}: ${colorWord}`)
          }
        })
      })
    })

    expect(violations).toEqual([])
  })

  test("resume.css is deleted and no longer imported", () => {
    expect(
      fs.existsSync(path.join(process.cwd(), "src/styles/resume.css"))
    ).toBe(false)

    const browserEntry = fs.readFileSync(
      path.join(process.cwd(), "gatsby-browser.ts"),
      "utf8"
    )
    expect(browserEntry).not.toContain("resume.css")
  })
})
