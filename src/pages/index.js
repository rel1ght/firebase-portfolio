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
      <Navbar siteSections={siteSections} />
      <CommandPalette />
      <div className="relative w-full max-w-full p-0 bg-canvas">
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
        <Footer />
      </div>
    </>
  )
}
