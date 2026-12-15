import { useEffect, useState } from "react"
import { FaMoon, FaSun } from "react-icons/fa"

export const THEME_STORAGE_KEY = "portfolio-theme"

export type Theme = "light" | "dark"

const LIGHT_THEME: Theme = "light"
const DARK_THEME: Theme = "dark"
const FOCUS_CLASS_NAME =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
const DEFAULT_CLASS_NAME =
  "inline-flex shrink-0 items-center justify-center rounded border border-text/10 p-2 text-heading"

// The attribute is the single source of truth: the head bootstrap sets it
// before first paint, and every toggle (nav button or palette action)
// reads and writes it, so instances never drift from the painted theme.
export function getCurrentTheme(): Theme {
  if (typeof document === "undefined") {
    return DARK_THEME
  }
  return document.documentElement.dataset.theme === LIGHT_THEME
    ? LIGHT_THEME
    : DARK_THEME
}

export function applyTheme(theme: Theme): Theme {
  document.documentElement.dataset.theme = theme
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage can throw in private browsing or with quotas full; the
    // attribute flip above already applied the choice for this visit.
  }
  return theme
}

export function toggleTheme(): Theme {
  return applyTheme(
    getCurrentTheme() === LIGHT_THEME ? DARK_THEME : LIGHT_THEME
  )
}

export interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
}

export default function ThemeToggle({
  className = DEFAULT_CLASS_NAME,
  showLabel = false,
}: ThemeToggleProps) {
  // SSR renders dark to match the no-JavaScript default; the effect below
  // syncs the icon to the bootstrap-set attribute right after mount.
  const [theme, setTheme] = useState(DARK_THEME)
  const isLightTheme = theme === LIGHT_THEME

  useEffect(() => {
    setTheme(getCurrentTheme())
    if (typeof MutationObserver !== "function") {
      return undefined
    }
    // Another control (palette action, another toggle instance) flips the
    // same attribute; observing it keeps every instance's label honest.
    const themeObserver = new MutationObserver(() => {
      setTheme(getCurrentTheme())
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    })
    return () => themeObserver.disconnect()
  }, [])

  function handleToggle() {
    setTheme(toggleTheme())
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        isLightTheme ? "Switch to dark theme" : "Switch to light theme"
      }
      aria-pressed={isLightTheme}
      className={`${className} ${FOCUS_CLASS_NAME}`}
    >
      <span aria-hidden="true" className="inline-flex">
        {isLightTheme ? <FaMoon /> : <FaSun />}
      </span>
      {showLabel ? (
        <span>{isLightTheme ? "Dark theme" : "Light theme"}</span>
      ) : null}
    </button>
  )
}
