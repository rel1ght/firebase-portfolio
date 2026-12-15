import React from "react"
import { Link } from "gatsby"
import { NOTES_BY_DATE_DESCENDING, formatNoteDate } from "../config/notes"
import { SiteHead } from "../components/siteHead"

const FOCUS_CLASS_NAME =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"

export default function Notes() {
  return (
    <main className="bg-canvas min-h-screen w-full px-4 py-10 lg:px-10">
      <div className="mx-auto w-full max-w-5xl">
        <Link
          to="/"
          className={`mb-8 inline-block rounded ${FOCUS_CLASS_NAME}`}
        >
          {"\u2190"} Back home
        </Link>

        {/* Eyebrow + display title mirror SectionHeading, but as an h1
            because this is a standalone page rather than a homepage
            section. */}
        <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-accent-hover uppercase">
          Writing
        </p>
        <h1 className="mb-4 text-4xl">Notes</h1>
        <p className="mb-10 max-w-2xl">
          Short notes on design systems, design tokens, and frontend performance
          — the work behind the numbers on the homepage.
        </p>

        <ul className="grid list-none grid-cols-1 gap-6 p-0">
          {NOTES_BY_DATE_DESCENDING.map((note) => (
            <li key={note.slug}>
              <article className="rounded-theme border border-white/10 bg-surface p-6">
                <Link
                  to={`/notes/${note.slug}/`}
                  className={`group block rounded ${FOCUS_CLASS_NAME}`}
                >
                  <h2 className="text-info transition group-hover:text-accent-hover">
                    {note.title}
                  </h2>
                </Link>
                <p className="mt-2 text-sm text-text-muted">
                  <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
                </p>
                <p className="mt-3">{note.summary}</p>
                {note.tags && note.tags.length > 0 && (
                  <ul
                    aria-label="Tags"
                    className="mt-4 flex list-none flex-wrap gap-2 p-0"
                  >
                    {note.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded border border-white/10 bg-surface-raised px-2 py-0.5 text-xs font-semibold text-text"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

export function Head() {
  return (
    <SiteHead
      title="Writing"
      description="Notes on design systems, design tokens, and frontend performance."
    />
  )
}
