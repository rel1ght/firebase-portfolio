import React from "react"
import { Link } from "gatsby"
import { PROJECTS } from "../config/projects"
import { PROJECT_CONTENT_BY_SLUG } from "../components/projects/projectContent"
import { SiteHead } from "../components/siteHead"

function findProjectIndex(slug) {
  return PROJECTS.findIndex((project) => project.slug === slug)
}

export default function ProjectCaseStudy({ pageContext }) {
  const projectIndex = findProjectIndex(pageContext.slug)
  const project = PROJECTS[projectIndex]
  const Content = PROJECT_CONTENT_BY_SLUG[project.slug]
  const previousProject = PROJECTS[projectIndex - 1]
  const nextProject = PROJECTS[projectIndex + 1]

  return (
    <main className="flex-bg-primary min-h-screen w-full px-4 py-10 lg:px-10">
      <div className="mx-auto w-full max-w-5xl">
        <Link
          to="/#projects"
          className="mb-8 inline-block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warning"
        >
          {"\u2190"} Back to projects
        </Link>

        <div className="flex flex-col items-center">
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            className="workThumbnail mb-6 max-h-64 w-auto max-w-full"
          />
          <h1 className="mb-1 w-full max-w-4xl px-4 text-center">{project.title}</h1>
          <div className="mb-4 w-full max-w-4xl px-4 text-center">
            <h6 className="green uppercase">{project.tagline}</h6>
          </div>
        </div>

        {(project.role || project.stack || project.outcome) && (
          <dl className="interiorExpandedContent mb-8 flex w-full flex-wrap gap-x-10 gap-y-4">
            {project.role && (
              <div>
                <dt className="orange">Role</dt>
                <dd className="mb-0">{project.role}</dd>
              </div>
            )}
            {project.stack && (
              <div>
                <dt className="orange">Stack</dt>
                <dd className="mb-0">{project.stack.join(", ")}</dd>
              </div>
            )}
            {project.outcome && (
              <div>
                <dt className="orange">Outcome</dt>
                <dd className="mb-0">{project.outcome}</dd>
              </div>
            )}
          </dl>
        )}

        <Content />

        <nav
          aria-label="More projects"
          className="mt-10 flex w-full flex-wrap items-center justify-between gap-4"
        >
          {previousProject ? (
            <Link
              to={`/projects/${previousProject.slug}/`}
              className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warning"
            >
              {"\u2190"} Previous: {previousProject.title}
            </Link>
          ) : (
            <span />
          )}
          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}/`}
              className="ml-auto rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warning"
            >
              Next: {nextProject.title} {"\u2192"}
            </Link>
          )}
        </nav>
      </div>
    </main>
  )
}

export function Head({ pageContext }) {
  const projectIndex = findProjectIndex(pageContext.slug)
  const project = PROJECTS[projectIndex]
  if (!project) {
    return <SiteHead />
  }
  return (
    <SiteHead
      title={project.title}
      description={project.outcome || project.tagline}
    />
  )
}
