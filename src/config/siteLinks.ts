import { FaFileAlt, FaGithub, FaLinkedinIn } from "react-icons/fa"
import type { IconType } from "react-icons"

// Single source for the contact/profile URLs repeated across the hero,
// nav rail, contact section, and structured data, so they cannot drift
// apart when one destination changes.
export const SITE_URL = "https://tylermanion.xyz"
export const CONTACT_EMAIL = "contact@tylermanion.xyz"
export const LINKEDIN_URL = "https://www.linkedin.com/in/tylermanion/"
export const GITHUB_URL = "https://github.com/rel1ght"
export const RESUME_HREF = "/img/tyler-manion-resume.pdf"

export interface SocialLink {
  label: string
  href: string
  Icon: IconType
  ariaLabel: string
}

// The hero, contact section, and nav rail all render this same set, so
// it lives with the URLs it points at instead of three hand-kept copies.
export const SOCIAL_LINKS: SocialLink[] = [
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
