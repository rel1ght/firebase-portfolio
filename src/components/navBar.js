import React, { useState } from "react"
import { Link as ScrollLink } from "react-scroll"
import { StaticImage } from "gatsby-plugin-image"

export default function Navbar({ siteSections }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <nav
      className="fixed top-0 right-0 left-0 z-50 flex w-full flex-wrap items-center justify-between gap-y-2 bg-nav px-3 py-2 lg:h-screen lg:w-[17rem] lg:flex-col lg:justify-start lg:gap-0 lg:px-2 lg:py-8 lg:text-center"
      id="sideNav"
    >
      <ScrollLink
        smooth="easeInOutQuint"
        duration={1000}
        to="about"
        isDynamic
        className="shrink-0 lg:mt-auto lg:p-2"
        onClick={closeMenu}
      >
        <span className="block lg:hidden">Tyler Manion</span>
        <span className="hidden lg:block">
          <StaticImage
            className="mx-auto mb-2 h-auto max-w-full rounded-full border-[0.5rem] border-white/20"
            src="../../static/img/profile.jpg"
            alt="avatar"
            placeholder="blurred"
          />
        </span>
      </ScrollLink>
      <button
        id="navbar-toggle-button"
        className="inline-flex shrink-0 items-center justify-center rounded border border-white/10 p-2 text-white focus:outline-accent-hover lg:hidden"
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        aria-expanded={menuOpen}
        aria-controls="navbarSupportedContent"
        aria-label="Toggle navigation"
      >
        <span className="flex h-[1.25em] w-[1.5em] flex-col justify-center gap-1.5">
          <span className="block h-0.5 w-full bg-white" />
          <span className="block h-0.5 w-full bg-white" />
          <span className="block h-0.5 w-full bg-white" />
        </span>
      </button>
      <div
        className={`w-full basis-full flex-col lg:mb-auto lg:flex lg:basis-auto lg:items-start lg:grow-0 ${menuOpen ? "flex" : "hidden"}`}
        id="navbarSupportedContent"
      >
        <ul className="m-0 flex w-full list-none flex-col p-0">
          {siteSections.map((section) => (
            <li key={section.anchor} className="block cursor-pointer">
              <ScrollLink
                isDynamic
                currentClassName="text-white"
                className="block w-full py-1 font-extrabold tracking-wider uppercase transition hover:-translate-y-px hover:drop-shadow-[0_0.2rem_0.2rem_rgba(0,0,0,0.2)] active:translate-y-px"
                to={section.anchor}
                spy={true}
                smooth="easeInOutQuint"
                offset={-100}
                duration={1500}
                onClick={closeMenu}
              >
                {section.title}
              </ScrollLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
