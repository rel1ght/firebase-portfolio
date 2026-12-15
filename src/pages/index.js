import React from "react"
// Styling (global: gatsby-browser.js loads tailwind.css)
import "react-tooltip/dist/react-tooltip.css"
// Components
import Navbar from "../components/navBar"
import CommandPalette from "../components/commandPalette"
import Footer from "../components/footer"
import ProofStrip from "../components/proofStrip"
import { SiteHead } from "../components/siteHead"

import { siteSections } from "../config/siteSections"

export const Head = SiteHead

export default function Index() {
  return (
    <>
      {/* First focusable element, so keyboard users can bypass the
          sidebar nav instead of tabbing through every section link. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[80] focus:rounded focus:bg-surface-raised focus:px-4 focus:py-2 focus:text-text"
      >
        Skip to content
      </a>
      <Navbar siteSections={siteSections} />
      <CommandPalette />
      <div className="relative w-full max-w-full p-0 bg-canvas">
        {/* tabIndex -1 lets the skip link move focus, not just scroll,
            which some browsers skip for a bare anchor target. */}
        <main id="main" tabIndex={-1}>
          {siteSections.map((section, index) => (
            <div key={section.anchor}>
              {section.component}
              {/* Proof strip sits between the hero and the rest of the page
                without becoming a nav section of its own. */}
              {index === 0 && <ProofStrip />}
              {/* don't show the hr on the last section */}
              {index !== siteSections.length - 1 && (
                <hr
                  aria-hidden="true"
                  className="m-0 h-px border-0 bg-surface-raised"
                />
              )}
            </div>
          ))}
        </main>
        <Footer />
      </div>
    </>
  )
}
