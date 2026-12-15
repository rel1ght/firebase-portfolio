import React from "react"

// Only Muli (body) and Rambla (headings) are referenced by the design
// tokens in src/styles/tailwind.css; loading unused families and the
// retired icon stylesheet cost requests and render-blocking CSS for
// type that never appears. display=swap keeps text visible while the
// fonts load, and preconnect shortens the handshake to each origin.
export default function Fonts() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Muli:ital,wght@0,400;0,800;1,400;1,800&family=Rambla:wght@400&display=swap"
        rel="stylesheet"
      />
    </>
  )
}
