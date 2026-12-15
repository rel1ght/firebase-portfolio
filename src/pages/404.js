import React from "react"
// Styling (global: gatsby-browser.js loads tailwind.css)
import "react-tooltip/dist/react-tooltip.css"
// Components
import Navbar from "../components/navBar"
import { SiteHead } from "../components/siteHead"
import { siteSections } from "../config/siteSections"

export const Head = SiteHead
export default function FourOhFour() {
  return (
    <>
      <Navbar siteSections={siteSections} />
      <main className="relative flex min-h-screen w-full max-w-full items-center p-0 bg-canvas">
        <div className="flex h-full w-full flex-col items-center justify-center">
          <h1 className="block text-center">
            <span className="text-accent-hover">404</span>
          </h1>
          {/* p, not h4: nothing sits between the h1 and this line, so a
              heading here would skip two levels in the outline. */}
          <p className="mt-2 block text-center font-display font-bold text-heading">
            Sorry, couldn't find what you were looking for
          </p>
        </div>
      </main>
    </>
  )
}
