import React from "react"

/**
 * Shared document head markup for Gatsby's built-in Head API.
 * Use: `export { SiteHead as Head } from "../components/siteHead"` on each page.
 */
export function SiteHead() {
  return (
    <>
      <title>Tyler Manion</title>
      <meta name="description" content="It's like a resume, but nerdier!" />

      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://tylermanion.xyz/" />
      <meta property="og:title" content="Tyler Manion's Portfolio Site" />
      <meta
        property="og:description"
        content="It's like a resume, but nerdier!"
      />
      <meta
        property="og:image"
        content="https://tylermanion.xyz/img/faviconv1.png"
      />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content="tylermanion.xyz" />
      <meta name="twitter:title" content="Tyler Manion's Portfolio Site" />
      <meta
        name="twitter:description"
        content="It's like a resume, but nerdier!"
      />
      <meta
        name="twitter:image"
        content="https://tylermanion.xyz/img/faviconv1.png"
      />
      <meta name="author" content="Tyler Manion" />
      <link rel="icon" href="/favicon.ico" />
      <link
        href="https://fonts.googleapis.com/css?family=Rambla&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css?family=Saira+Extra+Condensed:500,700"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css?family=Noto+Sans+HK&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css?family=Neuton&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css?family=Muli:400,400i,800,800i"
        rel="stylesheet"
      />
    </>
  )
}
