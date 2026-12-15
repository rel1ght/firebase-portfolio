import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react"
import { navigate } from "gatsby"
import { siteSections } from "../config/siteSections"
import { PROJECTS } from "../config/projects"
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_HREF,
} from "../config/siteLinks"
// Shared with Contact so the clipboard fallback behaves identically in both
// places instead of drifting apart as two hand-copied implementations.
import { copyEmailToClipboard } from "./contact"
import { toggleTheme } from "./themeToggle"

const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette"
const LISTBOX_ID = "command-palette-listbox"
const GROUP_LABELS = ["Sections", "Projects", "Actions"] as const

// Discriminated by kind: only items that navigate carry an href (and
// only sections carry an anchor), so activating an item never has to
// guess which fields exist.
interface SectionCommandItem {
  id: string
  group: "Sections"
  title: string
  searchText: string
  kind: "section"
  anchor: string
  href: string
}

interface LinkCommandItem {
  id: string
  group: "Projects" | "Actions"
  title: string
  searchText: string
  kind: "project" | "writing" | "email" | "resume" | "linkedin" | "github"
  href: string
}

interface CopyEmailCommandItem {
  id: string
  group: "Actions"
  title: string
  searchText: string
  kind: "copy-email"
}

interface ThemeCommandItem {
  id: string
  group: "Actions"
  title: string
  searchText: string
  kind: "theme"
}

type CommandItem =
  SectionCommandItem | LinkCommandItem | CopyEmailCommandItem | ThemeCommandItem

type CommandItemKind = CommandItem["kind"]

const EXTERNAL_KINDS: ReadonlySet<CommandItemKind> = new Set([
  "resume",
  "linkedin",
  "github",
  "email",
])

// Why: Cmd/Ctrl+K typed into a form field usually means the field's own
// shortcut context (or nothing), so the global toggle must leave those
// fields alone; the palette input is the one exception because its own
// handler owns the toggle while it is focused.
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false
  }
  if (target.isContentEditable) {
    return true
  }
  const tagName = target.tagName.toLowerCase()
  return tagName === "input" || tagName === "textarea"
}

interface ToggleKeyEvent {
  altKey: boolean
  ctrlKey: boolean
  key: string
  metaKey: boolean
}

function isToggleKeyDown(event: ToggleKeyEvent): boolean {
  return (
    (event.metaKey || event.ctrlKey) &&
    !event.altKey &&
    event.key.toLowerCase() === "k"
  )
}

// Every item is derived from the same config sources the page renders from,
// so the palette cannot offer a destination the page itself does not have.
function buildCommandItems(): CommandItem[] {
  const sectionItems: CommandItem[] = siteSections.map((section) => ({
    id: `command-section-${section.anchor}`,
    group: "Sections",
    title: section.title,
    kind: "section",
    anchor: section.anchor,
    href: `#${section.anchor}`,
    searchText: `${section.title} ${section.anchor}`.toLowerCase(),
  }))

  const projectItems: CommandItem[] = PROJECTS.map((project) => ({
    id: `command-project-${project.slug}`,
    group: "Projects",
    title: project.title,
    kind: "project",
    href: `/projects/${project.slug}/`,
    searchText: [
      project.title,
      project.slug,
      project.tagline,
      project.role,
      (project.stack || []).join(" "),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase(),
  }))

  const actionItems: CommandItem[] = [
    {
      id: "command-action-resume",
      group: "Actions",
      title: "Download résumé",
      kind: "resume",
      href: RESUME_HREF,
      searchText: "download résumé resume cv pdf",
    },
    {
      id: "command-action-copy-email",
      group: "Actions",
      title: "Copy email",
      kind: "copy-email",
      searchText: `copy email clipboard address ${CONTACT_EMAIL}`,
    },
    {
      id: "command-action-linkedin",
      group: "Actions",
      title: "LinkedIn",
      kind: "linkedin",
      href: LINKEDIN_URL,
      searchText: "linkedin profile",
    },
    {
      id: "command-action-github",
      group: "Actions",
      title: "GitHub",
      kind: "github",
      href: GITHUB_URL,
      searchText: "github code profile",
    },
    {
      id: "command-action-email",
      group: "Actions",
      title: "Email",
      kind: "email",
      href: `mailto:${CONTACT_EMAIL}`,
      searchText: `email mail message ${CONTACT_EMAIL}`,
    },
    {
      id: "command-action-theme",
      group: "Actions",
      title: "Toggle theme",
      kind: "theme",
      searchText: "toggle theme light dark mode appearance",
    },
    {
      id: "command-action-writing",
      group: "Actions",
      title: "Writing",
      kind: "writing",
      href: "/notes/",
      searchText: "writing notes articles blog rss",
    },
  ]

  return [...sectionItems, ...projectItems, ...actionItems]
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const [copyStatus, setCopyStatus] = useState("")
  const [hasCopied, setHasCopied] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  // Mirrors isOpen for stable callbacks and the single global listener, so
  // neither has to be re-registered (or risk a stale closure) on toggle.
  const isOpenRef = useRef(false)

  const allItems = useMemo(buildCommandItems, [])

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) {
      return allItems
    }
    return allItems.filter((item) => item.searchText.includes(normalizedQuery))
  }, [allItems, query])

  const activeItem = filteredItems[activeIndex] ?? null

  const openPalette = useCallback(() => {
    if (isOpenRef.current) {
      return
    }
    // Capture focus before the input takes it, so closing can put the user
    // back where they were — including on the nav trigger that opened us.
    const activeElement = document.activeElement
    previousFocusRef.current =
      activeElement instanceof HTMLElement && activeElement !== document.body
        ? activeElement
        : null
    setQuery("")
    setActiveIndex(0)
    setCopyStatus("")
    setHasCopied(false)
    isOpenRef.current = true
    setIsOpen(true)
  }, [])

  const closePalette = useCallback(() => {
    if (!isOpenRef.current) {
      return
    }
    isOpenRef.current = false
    setIsOpen(false)
    setCopyStatus("")
    setHasCopied(false)
    const elementToRefocus = previousFocusRef.current
    previousFocusRef.current = null
    if (
      elementToRefocus &&
      typeof elementToRefocus.focus === "function" &&
      document.contains(elementToRefocus)
    ) {
      elementToRefocus.focus()
    }
  }, [])

  // One global listener for the whole page lifetime: it owns the toggle
  // key and Escape, while the palette input handles arrows/Enter locally
  // (and the toggle/Escape that target it, so nothing fires twice).
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (isToggleKeyDown(event)) {
        if (inputRef.current && event.target === inputRef.current) {
          return
        }
        if (isTypingTarget(event.target)) {
          return
        }
        event.preventDefault()
        if (isOpenRef.current) {
          closePalette()
        } else {
          openPalette()
        }
        return
      }

      if (event.key === "Escape" && isOpenRef.current) {
        if (inputRef.current && event.target === inputRef.current) {
          return
        }
        event.preventDefault()
        closePalette()
      }
    }

    function handleOpenRequest() {
      openPalette()
    }

    window.addEventListener("keydown", handleKeyDown)
    // The nav trigger is a sibling subtree, so it asks the palette to open
    // by event rather than the page lifting palette state up to both.
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenRequest)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenRequest)
    }
  }, [closePalette, openPalette])

  // Focus the search field on open so keyboard flow starts immediately;
  // arrow keys then move the active descendant instead of DOM focus.
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Lock body scroll while the modal is up. Restoring in cleanup (rather
  // than only in close) also covers unmounting while open.
  useEffect(() => {
    if (!isOpen) {
      return undefined
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const activateItem = useCallback(
    async (item: CommandItem) => {
      if (!item) {
        return
      }

      // Copy stays inside the palette so its confirmation is actually seen;
      // every other action leaves, so close (and refocus) first.
      if (item.kind === "copy-email") {
        const didCopy = await copyEmailToClipboard()
        setHasCopied(didCopy)
        setCopyStatus(
          didCopy
            ? `Copied ${CONTACT_EMAIL} to clipboard`
            : "Copy failed — try the Email action instead"
        )
        return
      }

      closePalette()

      if (item.kind === "theme") {
        toggleTheme()
        return
      }
      if (item.kind === "section") {
        // Plain hash assignment lets the S5 smooth-scroll CSS carry the
        // travel on this homepage, where the section already exists.
        window.location.hash = item.anchor
        return
      }
      if (item.kind === "project" || item.kind === "writing") {
        navigate(item.href)
        return
      }
      if (item.kind === "email") {
        window.location.href = item.href
        return
      }
      // External profile/résumé links open in a new tab so the portfolio
      // the palette was launched from stays where the user left it.
      if (typeof window.open === "function") {
        window.open(item.href, "_blank", "noopener,noreferrer")
      }
    },
    [closePalette]
  )

  // Keep the active descendant visible inside the list without scrolling
  // the page behind it; jsdom has no layout, so guard the call.
  useEffect(() => {
    if (!isOpen || !activeItem) {
      return
    }
    const activeElement = document.getElementById(activeItem.id)
    if (activeElement && typeof activeElement.scrollIntoView === "function") {
      try {
        activeElement.scrollIntoView({ block: "nearest" })
      } catch {
        // Layout-less environments may throw; visibility is best-effort.
      }
    }
  }, [activeIndex, activeItem, isOpen])

  function moveActiveItem(offset: number) {
    if (filteredItems.length === 0) {
      return
    }
    setActiveIndex((currentIndex) => {
      const nextIndex =
        (currentIndex + offset + filteredItems.length) % filteredItems.length
      return nextIndex
    })
  }

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (isToggleKeyDown(event)) {
      event.preventDefault()
      closePalette()
      return
    }

    if (event.key === "Escape") {
      event.preventDefault()
      closePalette()
      return
    }
    if (event.key === "ArrowDown") {
      event.preventDefault()
      moveActiveItem(1)
      return
    }
    if (event.key === "ArrowUp") {
      event.preventDefault()
      moveActiveItem(-1)
      return
    }
    if (event.key === "Enter") {
      event.preventDefault()
      if (activeItem) {
        void activateItem(activeItem)
      }
    }
  }

  function handleQueryChange(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.target.value)
    // A new filter invalidates the old position; start from the first
    // match so Enter never activates an item the user is no longer seeing.
    setActiveIndex(0)
  }

  if (!isOpen) {
    return null
  }

  /* eslint-disable jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- Escape is the keyboard way to close; the backdrop click is a pointer-only enhancement. */
  return (
    <div
      data-testid="command-palette-backdrop"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm print:hidden"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePalette()
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-lg overflow-hidden rounded-theme border border-text/10 bg-surface-raised shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-text/10 px-4">
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-haspopup="listbox"
            aria-controls={LISTBOX_ID}
            aria-activedescendant={activeItem ? activeItem.id : undefined}
            aria-autocomplete="list"
            aria-label="Search commands"
            autoComplete="off"
            placeholder="Search sections, projects, actions… ⌘K"
            value={query}
            onChange={handleQueryChange}
            onKeyDown={handleInputKeyDown}
            className="min-w-0 flex-1 bg-transparent py-3 text-text placeholder:text-text-muted"
          />
          <kbd
            aria-hidden="true"
            className="shrink-0 rounded border border-text/10 bg-surface px-1.5 py-0.5 text-xs text-text-muted"
          >
            ⌘K
          </kbd>
        </div>

        {/* eslint-disable jsx-a11y/mouse-events-have-key-events -- Focus stays in the combobox input (aria-activedescendant pattern), so hover only moves the active descendant; there is no per-option focus for onFocus to mirror. */}
        <div
          id={LISTBOX_ID}
          role="listbox"
          aria-label="Commands"
          className="max-h-80 overflow-y-auto p-2"
        >
          {filteredItems.length === 0 ? (
            <p className="px-3 py-6 text-center text-text-muted">No matches</p>
          ) : (
            GROUP_LABELS.map((groupLabel) => {
              const groupItems = filteredItems.filter(
                (item) => item.group === groupLabel
              )
              if (groupItems.length === 0) {
                return null
              }
              return (
                <div key={groupLabel} role="group" aria-label={groupLabel}>
                  <div
                    aria-hidden="true"
                    className="px-2 pt-2 pb-1 text-xs font-bold tracking-wider text-text-muted uppercase"
                  >
                    {groupLabel}
                  </div>
                  {groupItems.map((item) => {
                    const itemIndex = filteredItems.indexOf(item)
                    const isActiveItem = itemIndex === activeIndex
                    const optionClassName = `flex w-full cursor-pointer items-center justify-between gap-3 rounded px-3 py-2 text-left ${
                      isActiveItem
                        ? "bg-surface text-heading"
                        : "text-text hover:bg-surface"
                    }`
                    const optionContent = (
                      <>
                        <span>{item.title}</span>
                        {EXTERNAL_KINDS.has(item.kind) && (
                          <span aria-hidden="true">↗</span>
                        )}
                        {item.kind === "copy-email" && hasCopied && (
                          <span aria-hidden="true">Copied</span>
                        )}
                      </>
                    )

                    // Options carry real hrefs so the destinations stay
                    // discoverable (and right-clickable); clicks route
                    // through activateItem instead of default navigation
                    // so the palette closes and focus is restored first.
                    // Copy and theme have no destination, so they render
                    // as buttons instead of links.
                    if (item.kind === "copy-email" || item.kind === "theme") {
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          id={item.id}
                          tabIndex={-1}
                          aria-selected={isActiveItem}
                          className={optionClassName}
                          onMouseOver={() => setActiveIndex(itemIndex)}
                          onClick={() => void activateItem(item)}
                        >
                          {optionContent}
                        </button>
                      )
                    }

                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        role="option"
                        id={item.id}
                        tabIndex={-1}
                        aria-selected={isActiveItem}
                        className={optionClassName}
                        {...(item.kind === "resume" ||
                        item.kind === "linkedin" ||
                        item.kind === "github"
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        onMouseOver={() => setActiveIndex(itemIndex)}
                        onClick={(event) => {
                          event.preventDefault()
                          void activateItem(item)
                        }}
                      >
                        {optionContent}
                      </a>
                    )
                  })}
                </div>
              )
            })
          )}
        </div>
        {/* eslint-enable jsx-a11y/mouse-events-have-key-events */}

        {copyStatus && (
          <p
            aria-live="polite"
            className="border-t border-text/10 px-4 py-2 text-sm text-success"
          >
            {copyStatus}
          </p>
        )}
      </div>
    </div>
  )
  /* eslint-enable jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */
}
