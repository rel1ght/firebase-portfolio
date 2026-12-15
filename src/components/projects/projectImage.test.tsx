import { render, screen } from "../../test-utils"
import { PROJECTS } from "../../config/projects"
import ProjectImage from "./projectImage"

// NOTE: this mock only records the props ProjectImage forwards; it
// cannot catch gatsby-plugin-image extraction failures (the plugin
// transform needs literal width/src per StaticImage branch). The
// real check is a clean build log with zero plugin ERRORs and
// srcsets capped at the variant widths.
jest.mock("gatsby-plugin-image", () => {
  return {
    StaticImage: (props: {
      alt: string
      src: string
      loading?: "eager" | "lazy"
      width?: number
    }) => (
      <img
        alt={props.alt}
        src={props.src}
        loading={props.loading}
        data-width={props.width}
      />
    ),
  }
})

describe("ProjectImage", () => {
  test("card variant renders a lazy pipeline image at width 224 for every slug", () => {
    PROJECTS.forEach((project) => {
      render(
        <ProjectImage
          slug={project.slug}
          alt={project.imageAlt}
          variant="card"
        />
      )

      const image = screen.getByAltText(project.imageAlt)
      expect(image).toHaveAttribute(
        "src",
        expect.stringContaining("assets/projects/")
      )
      expect(image).toHaveAttribute("data-width", "224")
      expect(image).toHaveAttribute("loading", "lazy")
    })
  })

  test("hero variant renders an eager pipeline image at width 256", () => {
    render(
      <ProjectImage
        slug="mountain-sky-goldens"
        alt="Mountain Sky Goldens project preview"
        variant="hero"
      />
    )

    const image = screen.getByAltText("Mountain Sky Goldens project preview")
    expect(image).toHaveAttribute("data-width", "256")
    expect(image).toHaveAttribute("loading", "eager")
  })

  test("renders nothing for an unknown slug in either variant", () => {
    const cardRender = render(
      <ProjectImage slug="not-a-project" alt="Missing" variant="card" />
    )
    expect(cardRender.container).toBeEmptyDOMElement()

    const heroRender = render(
      <ProjectImage slug="not-a-project" alt="Missing" variant="hero" />
    )
    expect(heroRender.container).toBeEmptyDOMElement()
  })
})
