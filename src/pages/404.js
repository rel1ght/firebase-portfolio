import React, { useEffect } from "react"
// Styling (global: gatsby-browser.js loads tailwind.css + resume.css)
import "react-tooltip/dist/react-tooltip.css"
import "animate.css"
// Components
import Navbar from "../components/navBar"
import { SiteHead } from "../components/siteHead"
import { siteSections } from "../config/siteSections"
import firebaseSetup from "../config/firebaseSetup"

export const Head = SiteHead
export default function FourOhFour() {
  useEffect(() => {
    firebaseSetup()
  }, [])
  return (
    <>
      <Navbar siteSections={siteSections} />
      <div className="relative flex min-h-screen w-full max-w-full items-center p-0 flex-bg-primary">
        <div className="flex h-full w-full flex-col items-center justify-center">
          <h1 className="block text-center">
            <span className="orange">404</span>
          </h1>
          <h4 className="mt-2 block text-center">
            Sorry, couldn't find what you were looking for
          </h4>
        </div>
      </div>
    </>
  )
}
