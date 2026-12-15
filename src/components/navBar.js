import React, { useEffect, useRef, useState } from "react"
import { StaticImage } from "gatsby-plugin-image"
import { FaLinkedinIn, FaGithub, FaFileAlt } from "react-icons/fa"
import { GITHUB_URL, LINKEDIN_URL, RESUME_HREF } from "../config/siteLinks"
import ThemeToggle from "./themeToggle"
const FOCUS_CLASS_NAME =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
const NAV_LINK_CLASS_NAME =
  "block w-full py-1 font-extrabold tracking-wider uppercase transition hover:-translate-y-px hover:drop-shadow-[0_0.2rem_0.2rem_rgba(0,0,0,0.2)] active:translate-y-px"

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    Icon: FaLinkedinIn,
    ariaLabel: "LinkedIn (opens in new tab)",
  },
  {
    label: "GitHub",
    href: GITHUB_URL,
    Icon: FaGithub,
    ariaLabel: "GitHub (opens in new tab)",
  },
  {
    label: "Résumé",
    href: RESUME_HREF,
    Icon: FaFileAlt,
    ariaLabel: "Résumé PDF (opens in new tab)",
  },
]

// Why: the palette is a sibling subtree on the homepage, so the nav asks
// it to open by event instead of the page lifting palette state to both.
function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new window.CustomEvent("open-command-palette"))
  }
}

export default function Navbar({ siteSections }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeAnchor, setActiveAnchor] = useState(siteSections[0]?.anchor)
  const scrollProgressRef = useRef(null)
  const toggleButtonRef = useRef(null)

  function closeMenu() {
    setMenuOpen(false)
  }

  // Escape is the mobile menu's keyboard exit; focus returns to the
  // toggle because the control that opened it is where the user left it.
  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false)
        toggleButtonRef.current?.focus()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [menuOpen])

  useEffect(() => {
    let animationFrameId = null

    function updateScrollState() {
      animationFrameId = null

      const scrollableDistance =
        document.documentElement.scrollHeight - window.innerHeight
      const scrollProgress =
        scrollableDistance > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableDistance))
          : 0
      if (scrollProgressRef.current) {
        scrollProgressRef.current.style.transform = `scaleX(${scrollProgress})`
      }

      // Environments without layout (jsdom, prerender checks) report every
      // offset as 0, which would always spy the last section; a page that
      // cannot scroll has no "current" section past the first.
      let nextActiveAnchor = siteSections[0]?.anchor
      if (scrollableDistance > 0) {
        const spyThreshold = window.scrollY + window.innerHeight / 3
        siteSections.forEach((section) => {
          const sectionElement = document.getElementById(section.anchor)
          if (sectionElement && sectionElement.offsetTop <= spyThreshold) {
            nextActiveAnchor = section.anchor
          }
        })
      }
      setActiveAnchor((currentAnchor) =>
        currentAnchor === nextActiveAnchor ? currentAnchor : nextActiveAnchor
      )
    }

    function handleScroll() {
      // Coalesce bursts of scroll events into one frame so the listener
      // never does layout work per event; the progress bar writes straight
      // to the DOM node instead of re-rendering the nav on every frame.
      if (animationFrameId !== null) {
        return
      }
      if (typeof window.requestAnimationFrame === "function") {
        animationFrameId = window.requestAnimationFrame(updateScrollState)
      } else {
        updateScrollState()
      }
    }

    updateScrollState()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (
        animationFrameId !== null &&
        typeof window.cancelAnimationFrame === "function"
      ) {
        window.cancelAnimationFrame(animationFrameId)
      }
    }
  }, [siteSections])

  return (
    <>
      <div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        ref={scrollProgressRef}
        className="fixed top-0 left-0 z-[60] h-1 w-full origin-left scale-x-0 bg-accent print:hidden"
      />
      <nav
        aria-label="Primary"
        className="fixed top-0 right-0 left-0 z-50 flex w-full flex-wrap items-center justify-between gap-y-2 bg-nav px-3 py-2 print:hidden lg:h-screen lg:w-[17rem] lg:flex-col lg:justify-start lg:gap-0 lg:px-2 lg:py-8 lg:text-center"
        id="sideNav"
      >
        <a
          href="#about"
          className="shrink-0 lg:mt-auto lg:p-2"
          onClick={closeMenu}
        >
          <span className="block lg:hidden">Tyler Manion</span>
          <span className="hidden lg:block">
            <StaticImage
              className="mx-auto mb-2 h-auto max-w-full rounded-full border-[0.5rem] border-text/20"
              src="../../static/img/profile.jpg"
              alt="avatar"
              placeholder="blurred"
              width={160}
            />
          </span>
        </a>
        {/* Grouping the mobile-only controls keeps the brand pinned left
            under justify-between instead of spreading every button out. */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            aria-haspopup="dialog"
            className={`inline-flex shrink-0 items-center justify-center rounded border border-text/10 p-2 text-heading ${FOCUS_CLASS_NAME}`}
          >
            <kbd aria-hidden="true">⌘K</kbd>
          </button>
          <button
            ref={toggleButtonRef}
            id="navbar-toggle-button"
            className={`inline-flex shrink-0 items-center justify-center rounded border border-text/10 p-2 text-heading ${FOCUS_CLASS_NAME}`}
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="navbarSupportedContent"
            aria-label="Toggle navigation"
          >
            <span className="flex h-[1.25em] w-[1.5em] flex-col justify-center gap-1.5">
              <span className="block h-0.5 w-full bg-heading" />
              <span className="block h-0.5 w-full bg-heading" />
              <span className="block h-0.5 w-full bg-heading" />
            </span>
          </button>
        </div>
        <div
          className={`w-full basis-full flex-col lg:flex lg:basis-auto lg:items-start lg:grow-0 ${menuOpen ? "flex" : "hidden"}`}
          id="navbarSupportedContent"
        >
          <ul className="m-0 flex w-full list-none flex-col p-0">
            {siteSections.map((section) => {
              const isActiveSection = section.anchor === activeAnchor
              return (
                <li key={section.anchor} className="block cursor-pointer">
                  <a
                    href={`#${section.anchor}`}
                    onClick={closeMenu}
                    aria-current={isActiveSection ? "true" : undefined}
                    className={`${NAV_LINK_CLASS_NAME} ${
                      isActiveSection ? "nav-link-active" : "text-info"
                    }`}
                  >
                    {section.title}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
        {/* Desktop-only conversion rail: the hero already carries these
            links on mobile, so repeating them there would only crowd the
            menu. mt-auto pins it to the sidebar foot. */}
        <div className="mt-auto hidden w-full border-t border-text/10 pt-4 lg:block">
          <p className="mb-3 flex items-center justify-center gap-2 text-sm">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-success"
            />
            Available for new opportunities
          </p>
          <div className="flex flex-col items-start gap-1">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette"
              aria-haspopup="dialog"
              className={`flex items-center gap-2 py-1 hover:text-accent-hover ${FOCUS_CLASS_NAME}`}
            >
              Command palette
              <kbd
                aria-hidden="true"
                className="rounded border border-text/10 px-1 text-xs"
              >
                ⌘K
              </kbd>
            </button>
            <ThemeToggle
              showLabel
              className="flex items-center gap-2 py-1 hover:text-accent-hover"
            />
            {SOCIAL_LINKS.map(({ label, href, Icon, ariaLabel }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={ariaLabel}
                className={`flex items-center gap-2 py-1 hover:text-accent-hover ${FOCUS_CLASS_NAME}`}
              >
                <Icon aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  )
}
