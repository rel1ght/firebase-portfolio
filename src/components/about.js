import React, { Suspense, lazy, useEffect, useState } from "react"
import { FaLinkedinIn, FaGithub, FaFileAlt } from "react-icons/fa"
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_HREF,
} from "../config/siteLinks"

// Decorative-only, and its wrapper hides it below the lg breakpoint, so
// load it after the hero text paints and skip the download entirely on
// narrow viewports or for reduced-motion users instead of paying for it
// in the initial bundle.
const Particles = lazy(() => import("./particles"))

const FOCUS_CLASS_NAME =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
const PRIMARY_CTA_CLASS_NAME = `inline-flex items-center justify-center rounded-full bg-accent-strong px-6 py-3 font-semibold text-white hover:opacity-90 ${FOCUS_CLASS_NAME}`
const SECONDARY_CTA_CLASS_NAME = `inline-flex items-center justify-center rounded-full border border-text px-6 py-3 font-semibold text-text hover:border-accent hover:text-accent-hover ${FOCUS_CLASS_NAME}`
const TEXT_LINK_CLASS_NAME = `text-info hover:text-accent-hover ${FOCUS_CLASS_NAME}`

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

export default function About() {
  const [shouldLoadParticles, setShouldLoadParticles] = useState(false)

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      return undefined
    }
    const wideViewportQuery = window.matchMedia("(min-width: 1024px)")
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    )
    const syncParticlesAvailability = () =>
      setShouldLoadParticles(
        wideViewportQuery.matches && !reducedMotionQuery.matches
      )
    syncParticlesAvailability()
    wideViewportQuery.addEventListener("change", syncParticlesAvailability)
    reducedMotionQuery.addEventListener("change", syncParticlesAvailability)
    return () => {
      wideViewportQuery.removeEventListener("change", syncParticlesAvailability)
      reducedMotionQuery.removeEventListener(
        "change",
        syncParticlesAvailability
      )
    }
  }, [])

  return (
    <div className="relative">
      {shouldLoadParticles && (
        <Suspense fallback={null}>
          <Particles />
        </Suspense>
      )}
      <section
        id="about"
        className="section-shell flex min-h-screen items-center"
      >
        <div className="relative z-10 w-full">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-success px-3 py-1 text-sm font-medium text-text">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-success"
            />
            Available for new opportunities
          </p>
          <h1 className="mb-3 text-5xl leading-none text-heading sm:text-6xl lg:text-7xl">
            Tyler Manion
          </h1>
          <p className="mb-4 text-2xl font-semibold text-accent-hover sm:text-3xl">
            UX Designer &amp; Frontend Developer
          </p>
          <p className="text-lg mb-8 max-w-2xl">
            Led a cross-framework design system spanning{" "}
            <strong>100+ components</strong> across{" "}
            <strong>6 enterprise web apps</strong> used by{" "}
            <strong>90+ engineers</strong> — cutting frontend bundle size by{" "}
            <strong>85%</strong> and improving build pipeline speed{" "}
            <strong>15×</strong>.
          </p>
          <div className="mb-8 flex flex-wrap items-center gap-4 print:hidden">
            {/* Native anchor so the prerendered CTA carries a real href
                and stays focusable without JS. */}
            <a href="#projects" className={PRIMARY_CTA_CLASS_NAME}>
              View projects
            </a>
            <a
              href={RESUME_HREF}
              target="_blank"
              rel="noreferrer"
              className={SECONDARY_CTA_CLASS_NAME}
            >
              Download résumé
            </a>
          </div>
          <p className="mb-6 text-base">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={TEXT_LINK_CLASS_NAME}
            >
              {CONTACT_EMAIL}
            </a>
            <span aria-hidden="true">&nbsp;·&nbsp;</span>
            <a href="tel:402-612-3862" className={TEXT_LINK_CLASS_NAME}>
              (402) 612-3862
            </a>
          </p>
          <div className="flex gap-4">
            {SOCIAL_LINKS.map(({ label, href, Icon, ariaLabel }) => (
              <div key={label} className="inline-flex flex-col">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={ariaLabel}
                  className={`mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-surface-raised text-2xl text-heading transition-colors hover:bg-accent-strong hover:text-white ${FOCUS_CLASS_NAME}`}
                >
                  <Icon aria-hidden="true" />
                </a>
                <p className="mt-1 text-center text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
