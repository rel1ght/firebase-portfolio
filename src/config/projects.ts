// Single metadata source for project case studies. gatsby-node.ts loads
// this file outside the webpack bundle, so it must stay free of JSX/CSS
// imports — case-study body components are mapped by slug in
// src/components/projects/projectContent.tsx instead. Role/stack/outcome
// facts below are derived from the existing content components; fields with
// no factual basis in those files are omitted rather than invented.
export interface Project {
  slug: string
  title: string
  tagline: string
  role: string
  stack?: string[]
  outcome: string
  imageSrc: string
  imageAlt: string
}

export const PROJECTS: Project[] = [
  {
    slug: "leads",
    title: "LEADS",
    tagline:
      "A platform to identify, investigate, and dismantle online human trafficking rings",
    role: "UI design and frontend development",
    stack: ["React", "Material UI"],
    outcome:
      "Now used across the country by Homeland Security and state task forces against trafficking operations",
    imageSrc: "/img/leadsthumbnail.jpg",
    imageAlt: "LEADS project preview",
  },
  {
    slug: "saki-dashboard",
    title: "Omaha SAKI Dashboard",
    tagline: "A public information page to increase awareness and accountability",
    role: "Design and development",
    stack: ["Next.js"],
    outcome:
      "Shows kit-testing progress publicly; 50% of usable DNA matches existing records",
    imageSrc: "/img/sakithumbnail.jpg",
    imageAlt: "Omaha SAKI Dashboard project preview",
  },
  {
    slug: "deepict",
    title: "Deepict",
    tagline: "A way to find new meaning in familiar photos",
    role: "Concept, business plan, and prototype development",
    stack: ["React", "Ionic", "Firebase", "TravisCI"],
    outcome: "Working prototype published at deepict.xyz",
    imageSrc: "/img/deepictthumbnail.png",
    imageAlt: "Deepict project preview",
  },
  {
    slug: "mountain-sky-goldens",
    title: "Mountain Sky Goldens",
    tagline: "A custom-built website for the cutest puppies around",
    role: "Website build, logo/branding, and maintenance",
    stack: ["Gatsby JS", "Contentful CMS", "GraphQL"],
    outcome:
      "Owners have since sold multiple litters and report compliments on the site",
    imageSrc: "/img/mountainskygoldensthumbnail.png",
    imageAlt: "Mountain Sky Goldens project preview",
  },
  {
    slug: "fence",
    title: "Fence",
    tagline: "A tool to enhance the online artist experience",
    role: "UX/UI design case study",
    outcome: "Full design process documented in the Fence Case Study report",
    imageSrc: "/img/fencethumbnail.png",
    imageAlt: "Fence project preview",
  },
  {
    slug: "your-omaha",
    title: "Your Omaha",
    tagline:
      "A medium for citizen engagement and ownership of local communities",
    role: "UX design team member; homepage mockup",
    stack: ["Adobe XD"],
    outcome:
      "Concept app for citizen engagement, presented as a poster infographic",
    imageSrc: "/img/youromahathumbnail.jpg",
    imageAlt: "Your Omaha project preview",
  },
]
