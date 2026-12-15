import { Link } from "gatsby"
import {
  NOTES_BY_DATE_DESCENDING,
  formatNoteDate,
  type NoteBodyBlock,
} from "../config/notes"
import { SiteHead } from "../components/siteHead"

const FOCUS_CLASS_NAME =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"

interface NoteArticlePageContext {
  slug: string
}

// Props are shaped by what the template consumes (pageContext only);
// if a GraphQL query is added, switch to PageProps<Data, Context>.
interface NoteArticleProps {
  pageContext: NoteArticlePageContext
}

interface NoteHeadProps {
  pageContext: NoteArticlePageContext
}

function findNoteIndex(slug: string): number {
  return NOTES_BY_DATE_DESCENDING.findIndex((note) => note.slug === slug)
}

function NoteBodyBlock({ block }: { block: NoteBodyBlock }) {
  if (block.type === "h2") {
    return <h2 className="mt-10 mb-4 text-3xl">{block.text}</h2>
  }
  if (block.type === "quote") {
    return (
      <blockquote className="my-8 border-l-4 border-accent pl-4 font-display text-2xl text-heading italic">
        {block.text}
      </blockquote>
    )
  }
  if (block.type === "list") {
    return (
      <ul className="mb-4 list-disc space-y-2 pl-6">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }
  return <p className="mb-4 leading-relaxed">{block.text}</p>
}

export default function NoteArticle({ pageContext }: NoteArticleProps) {
  const noteIndex = findNoteIndex(pageContext.slug)
  const note = NOTES_BY_DATE_DESCENDING[noteIndex]
  if (!note) {
    return null
  }
  // Newest-first order: the element before this note is newer, the one
  // after it is older.
  const newerNote = NOTES_BY_DATE_DESCENDING[noteIndex - 1]
  const olderNote = NOTES_BY_DATE_DESCENDING[noteIndex + 1]

  return (
    <main className="bg-canvas min-h-screen w-full px-4 py-10 lg:px-10">
      <div className="mx-auto w-full max-w-3xl">
        <Link
          to="/notes/"
          className={`mb-8 inline-block rounded ${FOCUS_CLASS_NAME}`}
        >
          {"\u2190"} All notes
        </Link>

        <article>
          <h1 className="mb-4 text-5xl leading-tight">{note.title}</h1>
          <p className="mb-2 text-sm font-semibold tracking-wide text-text-muted">
            <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
          </p>
          {note.tags && note.tags.length > 0 && (
            <ul
              aria-label="Tags"
              className="mb-8 flex list-none flex-wrap gap-2 p-0"
            >
              {note.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded border border-text/10 bg-surface-raised px-2 py-0.5 text-xs font-semibold text-text"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {note.body.map((block, index) => (
            <NoteBodyBlock key={`${block.type}-${index}`} block={block} />
          ))}
        </article>

        <nav
          aria-label="More notes"
          className="mt-12 flex w-full flex-wrap items-center justify-between gap-4 border-t border-text/10 pt-6"
        >
          {olderNote ? (
            <Link
              to={`/notes/${olderNote.slug}/`}
              className={`rounded ${FOCUS_CLASS_NAME}`}
            >
              {"\u2190"} Older: {olderNote.title}
            </Link>
          ) : (
            <span />
          )}
          {newerNote && (
            <Link
              to={`/notes/${newerNote.slug}/`}
              className={`ml-auto rounded ${FOCUS_CLASS_NAME}`}
            >
              Newer: {newerNote.title} {"\u2192"}
            </Link>
          )}
        </nav>
      </div>
    </main>
  )
}

export function Head({ pageContext }: NoteHeadProps) {
  const note = NOTES_BY_DATE_DESCENDING[findNoteIndex(pageContext.slug)]
  if (!note) {
    return <SiteHead />
  }
  return <SiteHead title={note.title} description={note.summary} />
}
