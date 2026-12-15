import { siteSections } from "./siteSections"

describe("siteSections", () => {
  test("exports sections in expected order with stable anchors", () => {
    const expected = [
      { title: "About", anchor: "about" },
      { title: "Experience", anchor: "experience" },
      { title: "Projects", anchor: "projects" },
      { title: "Education", anchor: "education" },
      { title: "Skills", anchor: "skills" },
      { title: "Interests", anchor: "interests" },
      { title: "Awards", anchor: "awards" },
      { title: "Contact", anchor: "contact" },
    ]

    expect(siteSections).toHaveLength(expected.length)

    siteSections.forEach((section, i) => {
      expect(section.title).toBe(expected[i]?.title)
      expect(section.anchor).toBe(expected[i]?.anchor)
      expect(section.component).toBeDefined()
    })
  })
})
