import { StaticImage } from "gatsby-plugin-image"

// The slug -> file mapping lives here as explicit branches instead of
// a dynamic path built from the data model in src/config/projects.ts
// (which gatsby-node.ts loads outside the webpack bundle, where image
// imports would fail).
// The matching files under static/img/ stay for case-study bodies and
// social previews; these copies feed the sharp pipeline.
//
// width and loading are written as literals in every branch on
// purpose: the plugin's build-time transform extracts image options
// from the JSX at compile time and errors out on variables, silently
// falling back to intrinsic sizes. Only alt/className pass through as
// runtime props. The jest mock cannot catch extraction failures —
// the clean-build log (zero gatsby-plugin-image ERRORs, srcsets
// capped at 448/512) is the real check. Layout widths match the
// displayed sizes (224px card in max-w-56, 256px hero in w-64); the
// plugin's srcset extends to 2x, i.e. 448/512, never the intrinsic
// size beyond that.
export interface ProjectImageProps {
  slug: string
  alt: string
  variant?: "card" | "hero"
  className?: string
  imgClassName?: string
}

// className/imgClassName are required here: ProjectImage applies the
// "" defaults before delegating, so branches always receive strings.
type ProjectImageBranchProps = Omit<
  ProjectImageProps,
  "variant" | "className" | "imgClassName"
> & {
  className: string
  imgClassName: string
}

function CardProjectImage({
  slug,
  alt,
  className,
  imgClassName,
}: ProjectImageBranchProps) {
  switch (slug) {
    case "leads":
      return (
        <StaticImage
          src="../../assets/projects/leadsthumbnail.jpg"
          alt={alt}
          width={224}
          loading="lazy"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "saki-dashboard":
      return (
        <StaticImage
          src="../../assets/projects/sakithumbnail.jpg"
          alt={alt}
          width={224}
          loading="lazy"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "deepict":
      return (
        <StaticImage
          src="../../assets/projects/deepictthumbnail.png"
          alt={alt}
          width={224}
          loading="lazy"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "mountain-sky-goldens":
      return (
        <StaticImage
          src="../../assets/projects/mountainskygoldensthumbnail.png"
          alt={alt}
          width={224}
          loading="lazy"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "fence":
      return (
        <StaticImage
          src="../../assets/projects/fencethumbnail.png"
          alt={alt}
          width={224}
          loading="lazy"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "your-omaha":
      return (
        <StaticImage
          src="../../assets/projects/youromahathumbnail.jpg"
          alt={alt}
          width={224}
          loading="lazy"
          className={className}
          imgClassName={imgClassName}
        />
      )
    default:
      return null
  }
}

function HeroProjectImage({
  slug,
  alt,
  className,
  imgClassName,
}: ProjectImageBranchProps) {
  switch (slug) {
    case "leads":
      return (
        <StaticImage
          src="../../assets/projects/leadsthumbnail.jpg"
          alt={alt}
          width={256}
          loading="eager"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "saki-dashboard":
      return (
        <StaticImage
          src="../../assets/projects/sakithumbnail.jpg"
          alt={alt}
          width={256}
          loading="eager"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "deepict":
      return (
        <StaticImage
          src="../../assets/projects/deepictthumbnail.png"
          alt={alt}
          width={256}
          loading="eager"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "mountain-sky-goldens":
      return (
        <StaticImage
          src="../../assets/projects/mountainskygoldensthumbnail.png"
          alt={alt}
          width={256}
          loading="eager"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "fence":
      return (
        <StaticImage
          src="../../assets/projects/fencethumbnail.png"
          alt={alt}
          width={256}
          loading="eager"
          className={className}
          imgClassName={imgClassName}
        />
      )
    case "your-omaha":
      return (
        <StaticImage
          src="../../assets/projects/youromahathumbnail.jpg"
          alt={alt}
          width={256}
          loading="eager"
          className={className}
          imgClassName={imgClassName}
        />
      )
    default:
      return null
  }
}

// variant="card" (default) is the small homepage thumbnail; "hero" is
// the larger, eagerly loaded case-study header image.
export default function ProjectImage({
  slug,
  alt,
  variant = "card",
  className = "",
  imgClassName = "",
}: ProjectImageProps) {
  if (variant === "hero") {
    return (
      <HeroProjectImage
        slug={slug}
        alt={alt}
        className={className}
        imgClassName={imgClassName}
      />
    )
  }
  return (
    <CardProjectImage
      slug={slug}
      alt={alt}
      className={className}
      imgClassName={imgClassName}
    />
  )
}
