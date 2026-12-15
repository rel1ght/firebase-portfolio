const path = require("path")
const { PROJECTS } = require("./src/config/projects")

exports.createPages = ({ actions }) => {
  const { createPage } = actions

  PROJECTS.forEach((project) => {
    createPage({
      path: `/projects/${project.slug}/`,
      component: path.resolve(__dirname, "src/templates/projectCaseStudy.js"),
      context: { slug: project.slug },
    })
  })
}
