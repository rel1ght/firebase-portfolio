import fs from "fs"
import path from "path"
import type { GatsbyNode } from "gatsby"
import { PROJECTS } from "./src/config/projects"
import { NOTES } from "./src/config/notes"
import { buildRssXml } from "./src/utils/rss"

export const createPages: GatsbyNode["createPages"] = ({ actions }) => {
  const { createPage } = actions

  PROJECTS.forEach((project) => {
    createPage({
      path: `/projects/${project.slug}/`,
      component: path.resolve(__dirname, "src/templates/projectCaseStudy.tsx"),
      context: { slug: project.slug },
    })
  })

  // The /notes/ index is file-routed from src/pages/notes.tsx; only the
  // per-note articles need programmatic pages here.
  NOTES.forEach((note) => {
    createPage({
      path: `/notes/${note.slug}/`,
      component: path.resolve(__dirname, "src/templates/noteArticle.tsx"),
      context: { slug: note.slug },
    })
  })
}

// The feed is generated from the same NOTES data the pages render from,
// so /rss.xml can never point at notes that do not exist (or miss ones
// that do). Writing it in onPostBuild puts it in public/ after Gatsby
// has copied static assets there.
export const onPostBuild: GatsbyNode["onPostBuild"] = () => {
  const rssXmlPath = path.join(__dirname, "public", "rss.xml")
  // public/ exists by onPostBuild in a normal build, but creating it here
  // keeps the feed write from depending on build-order assumptions.
  fs.mkdirSync(path.dirname(rssXmlPath), { recursive: true })
  fs.writeFileSync(rssXmlPath, buildRssXml(NOTES), "utf8")
}
