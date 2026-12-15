import { render } from "../test-utils"
import { SiteHead } from "./siteHead"

function inHeadOrBody(
  container: HTMLElement,
  selector: string
): Element | null {
  return (
    document.head.querySelector(selector) || container.querySelector(selector)
  )
}

describe("SiteHead", () => {
  test("renders title, description meta, author, and font stylesheets", () => {
    const { container } = render(<SiteHead />)

    const title = inHeadOrBody(container, "title")
    expect(title).toBeTruthy()
    expect(title).toHaveTextContent("Tyler Manion")

    const description = inHeadOrBody(container, 'meta[name="description"]')
    expect(description).toBeTruthy()
    expect(description?.getAttribute("content")).toBe(
      "It's like a resume, but nerdier!"
    )

    const author = inHeadOrBody(container, 'meta[name="author"]')
    expect(author?.getAttribute("content")).toBe("Tyler Manion")

    const sheets = [
      ...document.head.querySelectorAll('link[rel="stylesheet"]'),
      ...container.querySelectorAll('link[rel="stylesheet"]'),
    ]
    // Only the families the design tokens reference (Muli + Rambla) load.
    expect(sheets).toHaveLength(1)
    const fontHref = sheets[0]?.getAttribute("href") || ""
    expect(fontHref).toContain("fonts.googleapis.com")
    expect(fontHref).toContain("Muli")
    expect(fontHref).toContain("Rambla")
    expect(fontHref).toContain("display=swap")
    expect(fontHref).not.toContain("Saira")
    expect(fontHref).not.toContain("Neuton")
    expect(fontHref).not.toContain("Noto")
    expect(fontHref).not.toContain("rawgit")

    const preconnectHrefs = [
      ...document.head.querySelectorAll('link[rel="preconnect"]'),
      ...container.querySelectorAll('link[rel="preconnect"]'),
    ].map((l) => l.getAttribute("href"))
    expect(preconnectHrefs).toContain("https://fonts.googleapis.com")
    expect(preconnectHrefs).toContain("https://fonts.gstatic.com")

    const icon = inHeadOrBody(container, 'link[rel="icon"]')
    expect(icon?.getAttribute("href")).toBe("/favicon.ico")
  })

  test("renders the blocking theme bootstrap before first paint", () => {
    const { container } = render(<SiteHead />)

    const scriptTexts = [
      ...document.head.querySelectorAll("script"),
      ...container.querySelectorAll("script"),
    ].map((script) => script.textContent)
    const bootstrapScript = scriptTexts.find((scriptText) =>
      scriptText.includes("portfolio-theme")
    )

    expect(bootstrapScript).toBeTruthy()
    expect(bootstrapScript).toContain('localStorage.getItem("portfolio-theme")')
    expect(bootstrapScript).toContain(
      'matchMedia("(prefers-color-scheme: light)")'
    )
    expect(bootstrapScript).toContain("dataset.theme")
  })

  test("renders per-page title and description when props are provided", () => {
    const { container } = render(
      <SiteHead
        title="Deepict"
        description="Working prototype published at deepict.xyz"
      />
    )

    const title = inHeadOrBody(container, "title")
    expect(title).toHaveTextContent("Deepict | Tyler Manion")

    const description = inHeadOrBody(container, 'meta[name="description"]')
    expect(description?.getAttribute("content")).toBe(
      "Working prototype published at deepict.xyz"
    )
  })

  test("renders the 1200x630 OG card for social images", () => {
    const { container } = render(<SiteHead />)

    const ogImage = inHeadOrBody(container, 'meta[property="og:image"]')
    expect(ogImage?.getAttribute("content")).toBe(
      "https://tylermanion.xyz/img/og-card.jpg"
    )
    expect(
      inHeadOrBody(container, 'meta[property="og:image:width"]')?.getAttribute(
        "content"
      )
    ).toBe("1200")
    expect(
      inHeadOrBody(container, 'meta[property="og:image:height"]')?.getAttribute(
        "content"
      )
    ).toBe("630")
    expect(
      inHeadOrBody(container, 'meta[property="og:image:alt"]')?.getAttribute(
        "content"
      )
    ).toContain("Tyler Manion")

    const twitterImage = inHeadOrBody(container, 'meta[name="twitter:image"]')
    expect(twitterImage?.getAttribute("content")).toBe(
      "https://tylermanion.xyz/img/og-card.jpg"
    )
  })

  test("advertises the RSS feed on every page", () => {
    const { container } = render(<SiteHead />)

    const rssLink = inHeadOrBody(
      container,
      'link[rel="alternate"][type="application/rss+xml"]'
    )
    expect(rssLink).toBeTruthy()
    expect(rssLink?.getAttribute("href")).toBe("/rss.xml")
  })

  test("renders valid Person JSON-LD structured data", () => {
    const { container } = render(<SiteHead />)

    const script = container.querySelector('script[type="application/ld+json"]')
    if (!script) {
      throw new Error("Expected the JSON-LD script element")
    }

    const structuredData: Record<string, string> = JSON.parse(
      script.textContent ?? ""
    )
    expect(structuredData["@context"]).toBe("https://schema.org")
    expect(structuredData["@type"]).toBe("Person")
    expect(structuredData.name).toBe("Tyler Manion")
    expect(structuredData.url).toBe("https://tylermanion.xyz/")
    expect(structuredData.jobTitle).toBe("UX Designer & Frontend Developer")
    expect(structuredData.email).toBe("contact@tylermanion.xyz")
    expect(structuredData.sameAs).toEqual(
      expect.arrayContaining([
        "https://www.linkedin.com/in/tylermanion/",
        "https://github.com/rel1ght",
      ])
    )
    expect(structuredData.worksFor).toEqual({
      "@type": "Organization",
      name: "biBerk",
    })
    expect(structuredData.knowsAbout).toEqual(
      expect.arrayContaining(["React", "Figma", "Design systems"])
    )
  })
})
