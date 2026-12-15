import React, { useState } from "react"
import {
  FaCheck,
  FaCopy,
  FaFileAlt,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa"
import SectionHeading from "./sectionHeading"
import Reveal from "./reveal"
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_HREF,
} from "../config/siteLinks"

const FOCUS_CLASS_NAME =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
const PRIMARY_CTA_CLASS_NAME = `inline-flex items-center justify-center rounded-full bg-accent-strong px-6 py-3 font-semibold text-white hover:opacity-90 ${FOCUS_CLASS_NAME}`
const SECONDARY_CTA_CLASS_NAME = `inline-flex items-center justify-center gap-2 rounded-full border border-text px-6 py-3 font-semibold text-text hover:border-accent hover:text-accent-hover ${FOCUS_CLASS_NAME}`
const SOCIAL_LINK_CLASS_NAME = `inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-raised px-4 py-2 font-semibold text-text hover:border-accent hover:text-accent-hover ${FOCUS_CLASS_NAME}`

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    Icon: FaLinkedinIn,
    ariaLabel: "LinkedIn (opens in new tab)",
  },
  {
    label: "GitHub",
    href: GITHUB_URL,
    Icon: FaGithub,
    ariaLabel: "GitHub (opens in new tab)",
  },
  {
    label: "Résumé",
    href: RESUME_HREF,
    Icon: FaFileAlt,
    ariaLabel: "Résumé PDF (opens in new tab)",
  },
]

// The Clipboard API needs a secure context and user activation, so fall
// back to a temporary textarea copy where the async API is unavailable or
// rejected rather than leaving the button silently broken.
export async function copyEmailToClipboard() {
  let didCopyWithClipboardApi = false
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function"
  ) {
    didCopyWithClipboardApi = await navigator.clipboard
      .writeText(CONTACT_EMAIL)
      .then(() => true)
      .catch(() => false)
  }
  if (didCopyWithClipboardApi) {
    return true
  }

  const textAreaElement = document.createElement("textarea")
  textAreaElement.value = CONTACT_EMAIL
  textAreaElement.setAttribute("readonly", "")
  textAreaElement.style.position = "absolute"
  textAreaElement.style.left = "-9999px"
  document.body.appendChild(textAreaElement)
  textAreaElement.select()
  try {
    return (
      typeof document.execCommand === "function" && document.execCommand("copy")
    )
  } catch {
    return false
  } finally {
    document.body.removeChild(textAreaElement)
  }
}

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState("")
  const [hasCopied, setHasCopied] = useState(false)

  async function handleCopyEmail() {
    const didCopy = await copyEmailToClipboard()
    setHasCopied(didCopy)
    setCopyStatus(
      didCopy
        ? `Copied ${CONTACT_EMAIL} to clipboard`
        : "Copy failed — please use the email link above"
    )
  }

  return (
    <section id="contact" className="section-shell flex items-center">
      <div className="w-full">
        <SectionHeading eyebrow="Get in touch" title="Contact" />
        <Reveal>
          <article className="max-w-2xl rounded-theme border border-white/10 bg-surface p-6 sm:p-8">
            <p className="mb-6 text-lg">
              Have a role, project, or question in mind? I would be glad to hear
              from you — send a note and we can take it from there.
            </p>
            <p className="mb-6 text-lg">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={`font-semibold text-info hover:text-accent-hover ${FOCUS_CLASS_NAME}`}
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-4 print:hidden">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={PRIMARY_CTA_CLASS_NAME}
              >
                Email me
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={SECONDARY_CTA_CLASS_NAME}
              >
                {hasCopied ? (
                  <FaCheck aria-hidden="true" />
                ) : (
                  <FaCopy aria-hidden="true" />
                )}
                {hasCopied ? "Copied" : "Copy email"}
              </button>
            </div>
            <p aria-live="polite" className="mt-3 min-h-6 text-sm text-success">
              {copyStatus}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon, ariaLabel }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={ariaLabel}
                  className={SOCIAL_LINK_CLASS_NAME}
                >
                  <Icon aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
