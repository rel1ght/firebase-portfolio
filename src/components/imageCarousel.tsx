import { useState } from "react"

const CONTROL_BUTTON_CLASS_NAME =
  "rounded border border-text px-3 py-1 text-sm hover:border-accent hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"

// Filename stems are the only per-slide description the data carries, so
// a stem with separators ("saki-funnel") becomes words; concatenated
// stems ("msghomepage") stay opaque and the numbered generic wins.
function getSlideAltDescription(imageSrc: string | undefined): string {
  const fileName = String(imageSrc).split("/").pop() || ""
  const fileStem = fileName.replace(/\.[^.]*$/, "")
  if (!/[-_]/.test(fileStem)) {
    return ""
  }
  return fileStem.replace(/[-_]+/g, " ").trim()
}

// Small purpose-built carousel for case-study screenshots. Replaces a
// slider library whose CSS/JS shipped on every page for a handful of
// prev/next navigations; buttons and dots keep it keyboard-operable
// and screen-reader friendly without a gesture dependency.
export interface ImageCarouselProps {
  images: string[]
  label: string
  className?: string
}

export default function ImageCarousel({
  images,
  label,
  className = "",
}: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!images || images.length === 0) {
    return null
  }

  const slideCount = images.length
  const activeImage = images[activeIndex]
  const activeImageAltDescription = getSlideAltDescription(activeImage)
  const showPreviousSlide = () =>
    setActiveIndex(
      (currentIndex) => (currentIndex - 1 + slideCount) % slideCount
    )
  const showNextSlide = () =>
    setActiveIndex((currentIndex) => (currentIndex + 1) % slideCount)

  return (
    <section aria-label={label} className={className}>
      {/* The first slide is the initially visible image, so it loads
          eagerly; later slides are below the fold until navigated to. */}
      <img
        src={activeImage}
        alt={
          activeImageAltDescription
            ? `${label} ${activeIndex + 1}: ${activeImageAltDescription}`
            : `${label} ${activeIndex + 1}`
        }
        loading={activeIndex === 0 ? "eager" : "lazy"}
        className="mx-auto block w-full max-w-full rounded object-contain"
      />
      {slideCount > 1 && (
        <div className="mt-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={showPreviousSlide}
            aria-label={`Previous slide in ${label}`}
            className={CONTROL_BUTTON_CLASS_NAME}
          >
            {"\u2190"} Previous
          </button>
          <div className="flex items-center gap-2">
            {images.map((imageSrc, imageIndex) => (
              <button
                key={imageSrc}
                type="button"
                onClick={() => setActiveIndex(imageIndex)}
                aria-label={`Go to slide ${imageIndex + 1} in ${label}`}
                aria-current={imageIndex === activeIndex ? "true" : undefined}
                className={`h-2.5 w-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  imageIndex === activeIndex ? "bg-accent" : "bg-text/40"
                }`}
              />
            ))}
            <span aria-live="polite" className="ml-2 text-sm">
              {activeIndex + 1} of {slideCount}
            </span>
          </div>
          <button
            type="button"
            onClick={showNextSlide}
            aria-label={`Next slide in ${label}`}
            className={CONTROL_BUTTON_CLASS_NAME}
          >
            Next {"\u2192"}
          </button>
        </div>
      )}
    </section>
  )
}
