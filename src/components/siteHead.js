import React from "react"
import Fonts from "./fonts"

/**
 * Shared document head markup for Gatsby's built-in Head API.
 * Use: `export { SiteHead as Head } from "../components/siteHead"` on each page,
 * or pass title/description for per-page metadata. Title and description
 * are kept optional so existing pages keep their current defaults.
 */
export function SiteHead({ title, description } = {}) {
  const pageTitle = title ? `${title} | Tyler Manion` : "Tyler Manion"
  const socialTitle = title
    ? `${title} | Tyler Manion's Portfolio Site`
    : "Tyler Manion's Portfolio Site"
  const pageDescription =
    description || "It's like a resume, but nerdier!"

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://tylermanion.xyz/" />
      <meta property="og:title" content={socialTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta
        property="og:image"
        content="https://tylermanion.xyz/img/faviconv1.png"
      />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content="tylermanion.xyz" />
      <meta name="twitter:title" content={socialTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta
        name="twitter:image"
        content="https://tylermanion.xyz/img/faviconv1.png"
      />
      <meta name="author" content="Tyler Manion" />
      <link rel="icon" href="/favicon.ico" />

      <Fonts />
    </>
  )
}
