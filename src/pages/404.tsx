import { Link } from "gatsby"
// Styling (global: gatsby-browser.js loads tailwind.css)
import "react-tooltip/dist/react-tooltip.css"
// Components
import Navbar from "../components/navBar"
import MazeGame from "../components/mazeGame"
import { SiteHead } from "../components/siteHead"
import { siteSections } from "../config/siteSections"

const FOCUS_CLASS_NAME =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
const PRIMARY_LINK_CLASS_NAME = `inline-flex min-h-11 items-center justify-center rounded-full bg-accent-strong px-6 py-2 font-semibold text-white hover:opacity-90 ${FOCUS_CLASS_NAME}`
const SECONDARY_LINK_CLASS_NAME = `inline-flex min-h-11 items-center justify-center rounded-full border border-text/10 bg-surface px-6 py-2 font-semibold text-heading hover:bg-surface-raised ${FOCUS_CLASS_NAME}`

interface RecoveryLink {
  label: string
  to: string
  isPrimary: boolean
}

const RECOVERY_LINKS: RecoveryLink[] = [
  { label: "Home", to: "/", isPrimary: true },
  { label: "Projects", to: "/#projects", isPrimary: false },
  { label: "Writing", to: "/notes/", isPrimary: false },
  { label: "Contact", to: "/#contact", isPrimary: false },
]

export default function FourOhFour() {
  return (
    <>
      <Navbar siteSections={siteSections} />
      <main className="relative flex min-h-screen w-full max-w-full items-center bg-canvas px-4 py-16">
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
          <p
            aria-hidden="true"
            className="mb-2 text-sm font-semibold tracking-[0.2em] text-accent-hover uppercase"
          >
            404
          </p>
          <h1 className="text-center text-4xl sm:text-5xl">
            This page took a wrong turn
          </h1>
          <p className="mt-4 max-w-xl text-center">
            Sorry, couldn&apos;t find what you were looking for. The link may be
            stale, or the page may have moved — try one of these instead.
          </p>

          <nav
            aria-label="Recovery links"
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {RECOVERY_LINKS.map((recoveryLink) => (
              <Link
                key={recoveryLink.label}
                to={recoveryLink.to}
                className={
                  recoveryLink.isPrimary
                    ? PRIMARY_LINK_CLASS_NAME
                    : SECONDARY_LINK_CLASS_NAME
                }
              >
                {recoveryLink.label}
              </Link>
            ))}
          </nav>

          <div className="mt-10 flex w-full justify-center">
            <MazeGame />
          </div>
        </div>
      </main>
    </>
  )
}

export function Head() {
  return (
    <SiteHead
      title="Page not found"
      description="This page could not be found. Head home, browse projects and writing, or get in touch instead."
    />
  )
}
