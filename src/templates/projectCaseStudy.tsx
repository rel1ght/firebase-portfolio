import { Link } from "gatsby"
import { PROJECTS } from "../config/projects"
import { PROJECT_CONTENT_BY_SLUG } from "../components/projects/projectContent"
import ProjectImage from "../components/projects/projectImage"
import { SiteHead } from "../components/siteHead"

interface ProjectCaseStudyPageContext {
  slug: string
}

// Props are shaped by what the template consumes (pageContext only);
// if a GraphQL query is added, switch to PageProps<Data, Context>.
interface ProjectCaseStudyProps {
  pageContext: ProjectCaseStudyPageContext
}

interface ProjectHeadProps {
  pageContext: ProjectCaseStudyPageContext
}

function findProjectIndex(slug: string): number {
  return PROJECTS.findIndex((project) => project.slug === slug)
}

export default function ProjectCaseStudy({
  pageContext,
}: ProjectCaseStudyProps) {
  const projectIndex = findProjectIndex(pageContext.slug)
  const project = PROJECTS[projectIndex]
  if (!project) {
    return null
  }
  const Content = PROJECT_CONTENT_BY_SLUG[project.slug]
  if (!Content) {
    return null
  }
  const previousProject = PROJECTS[projectIndex - 1]
  const nextProject = PROJECTS[projectIndex + 1]

  return (
    <main className="bg-canvas min-h-screen w-full px-4 py-10 lg:px-10">
      <div className="mx-auto w-full max-w-5xl">
        <Link
          to="/#projects"
          className="mb-8 inline-block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {"\u2190"} Back to projects
        </Link>

        <div className="flex flex-col items-center">
          <ProjectImage
            slug={project.slug}
            alt={project.imageAlt}
            variant="hero"
            className="mb-6 block w-64 max-w-full"
            imgClassName="cursor-pointer rounded border-2 border-transparent brightness-[80%] grayscale-[50%] shadow-[0_5px_5px_1px_black]"
          />
          <h1 className="mb-1 w-full max-w-4xl px-4 text-center">
            {project.title}
          </h1>
          <div className="mb-4 w-full max-w-4xl px-4 text-center">
            {/* p styled as the old h6: a tagline is a subtitle, and an
                h6 straight under the h1 corrupted the heading outline. */}
            <p className="font-display font-bold text-success uppercase">
              {project.tagline}
            </p>
          </div>
        </div>

        {(project.role || project.stack || project.outcome) && (
          <dl className="mb-8 flex w-full flex-wrap gap-x-10 gap-y-4 rounded-lg bg-surface p-8">
            {project.role && (
              <div>
                <dt className="text-accent-hover">Role</dt>
                <dd className="mb-0">{project.role}</dd>
              </div>
            )}
            {project.stack && (
              <div>
                <dt className="text-accent-hover">Stack</dt>
                <dd className="mb-0">{project.stack.join(", ")}</dd>
              </div>
            )}
            {project.outcome && (
              <div>
                <dt className="text-accent-hover">Outcome</dt>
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
              className="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {"\u2190"} Previous: {previousProject.title}
            </Link>
          ) : (
            <span />
          )}
          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}/`}
              className="ml-auto rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Next: {nextProject.title} {"\u2192"}
            </Link>
          )}
        </nav>
      </div>
    </main>
  )
}

export function Head({ pageContext }: ProjectHeadProps) {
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
