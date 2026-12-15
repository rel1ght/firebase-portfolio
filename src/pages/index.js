import React, { useEffect } from "react"
// Styling (global: gatsby-browser.js loads tailwind.css + resume.css)
import "react-tooltip/dist/react-tooltip.css"
import "animate.css"
// Components
import Navbar from "../components/navBar"
import { SiteHead } from "../components/siteHead"

import { siteSections } from "../config/siteSections"
import firebaseSetup from "../config/firebaseSetup"
import logrocketSetup from "../config/logrocketSetup"

export const Head = SiteHead

export default function Index() {
  useEffect(() => {
    firebaseSetup()
    logrocketSetup()
  }, [])
  return (
    <>
      <Navbar siteSections={siteSections} />
      <div className="relative w-full max-w-full p-0 flex-bg-primary">
        {siteSections.map((section, index) => (
          <div key={section.anchor}>
            {section.component}
            {/* don't show the hr on the last section */}
            {index !== siteSections.length - 1 && (
              <hr className="m-0 seperator" />
            )}
          </div>
        ))}
      </div>
    </>
  )
}
