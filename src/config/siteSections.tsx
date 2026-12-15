
import type { ReactNode } from "react"
import About from "../components/about"
import Experience from "../components/experience"
import Education from "../components/education"
import Skills from "../components/skills"
import Projects from "../components/projects/projects"
import Interests from "../components/interests"
import Awards from "../components/awards"
import Contact from "../components/contact"

export interface SiteSection {
  title: string
  anchor: string
  component: ReactNode
}

export const siteSectionsObj = {
  about: { title: "About", anchor: "about", component: <About /> },
  experience: {
    title: "Experience",
    anchor: "experience",
    component: <Experience />,
  },
  projects: { title: "Projects", anchor: "projects", component: <Projects /> },
  education: {
    title: "Education",
    anchor: "education",
    component: <Education />,
  },
  skills: { title: "Skills", anchor: "skills", component: <Skills /> },
  interests: {
    title: "Interests",
    anchor: "interests",
    component: <Interests />,
  },
  awards: { title: "Awards", anchor: "awards", component: <Awards /> },
  contact: { title: "Contact", anchor: "contact", component: <Contact /> },
}

export const siteSections: SiteSection[] = [
  siteSectionsObj.about,
  siteSectionsObj.experience,
  siteSectionsObj.projects,
  siteSectionsObj.education,
  siteSectionsObj.skills,
  siteSectionsObj.interests,
  siteSectionsObj.awards,
  siteSectionsObj.contact,
]
