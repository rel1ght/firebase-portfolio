import React from "react"

const FOCUS_CLASS_NAME =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mx-auto w-full max-w-[75rem] px-3 pb-10">
      <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-text-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <p>© {currentYear} Tyler Manion. All rights reserved.</p>
        <p>Built with Gatsby, React &amp; Tailwind CSS · Hosted on Firebase</p>
        <p>Set in Rambla &amp; Muli</p>
        <a
          href="/notes/"
          className={`font-semibold text-info hover:text-accent-hover ${FOCUS_CLASS_NAME}`}
        >
          Writing
        </a>
        <a
          href="#about"
          className={`font-semibold text-info hover:text-accent-hover print:hidden ${FOCUS_CLASS_NAME}`}
        >
          Back to top
        </a>
      </div>
    </footer>
  )
}
