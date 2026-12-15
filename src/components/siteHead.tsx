import Fonts from "./fonts"
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  SITE_URL,
} from "../config/siteLinks"
import { THEME_STORAGE_KEY } from "./themeToggle"

// Blocking inline script: it must set data-theme before the stylesheet
// paints, or a stored light choice flashes dark surfaces first. Storage
// reads can throw (private browsing), so the OS preference is consulted
// outside that guard instead of abandoning the choice with the read.
const THEME_BOOTSTRAP_SCRIPT = `(function(){var theme="dark";try{var storedTheme=window.localStorage.getItem("${THEME_STORAGE_KEY}");if(storedTheme==="light"||storedTheme==="dark"){theme=storedTheme;}else if(window.matchMedia("(prefers-color-scheme: light)").matches){theme="light";}}catch(error){try{if(window.matchMedia("(prefers-color-scheme: light)").matches){theme="light";}}catch(ignoredError){}}document.documentElement.dataset.theme=theme;})();`

const SITE_PAGE_URL = `${SITE_URL}/`
const OG_IMAGE_URL = `${SITE_URL}/img/og-card.jpg`
const OG_IMAGE_WIDTH = "1200"
const OG_IMAGE_HEIGHT = "630"
const OG_IMAGE_ALT = "Tyler Manion — UX Designer & Frontend Developer"

// Structured data mirrors the identity already visible in the hero and
// experience sections (role, current employer, profile links) so search
// engines read the same facts instead of scraping fragments; knowsAbout
// stays limited to skills the skills section actually lists.
const PERSON_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tyler Manion",
  url: SITE_PAGE_URL,
  image: OG_IMAGE_URL,
  email: CONTACT_EMAIL,
  jobTitle: "UX Designer & Frontend Developer",
  worksFor: {
    "@type": "Organization",
    name: "biBerk",
  },
  sameAs: [LINKEDIN_URL, GITHUB_URL],
  knowsAbout: [
    "UX design",
    "Design systems",
    "Frontend development",
    "React",
    "JavaScript",
    "Figma",
    "Wireframing",
    "User testing",
    "Responsive design",
  ],
}

/**
 * Shared document head markup for Gatsby's built-in Head API.
 * Use: `export { SiteHead as Head } from "../components/siteHead"` on each page,
 * or pass title/description for per-page metadata. Title and description
 * are kept optional so existing pages keep their current defaults.
 */
export interface SiteHeadProps {
  title?: string
  description?: string
}

export function SiteHead({ title, description }: SiteHeadProps = {}) {
  const pageTitle = title ? `${title} | Tyler Manion` : "Tyler Manion"
  const socialTitle = title
    ? `${title} | Tyler Manion's Portfolio Site`
    : "Tyler Manion's Portfolio Site"
  const pageDescription = description || "It's like a resume, but nerdier!"

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={SITE_PAGE_URL} />
      <meta property="og:title" content={socialTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={OG_IMAGE_URL} />
      <meta property="og:image:width" content={OG_IMAGE_WIDTH} />
      <meta property="og:image:height" content={OG_IMAGE_HEIGHT} />
      <meta property="og:image:alt" content={OG_IMAGE_ALT} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content="tylermanion.xyz" />
      <meta name="twitter:title" content={socialTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={OG_IMAGE_URL} />
      <meta name="author" content="Tyler Manion" />
      <link rel="icon" href="/favicon.ico" />
      <link
        rel="alternate"
        type="application/rss+xml"
        title="Tyler Manion — Writing"
        href="/rss.xml"
      />

      <script type="application/ld+json">
        {JSON.stringify(PERSON_STRUCTURED_DATA)}
      </script>

      <Fonts />
    </>
  )
}
