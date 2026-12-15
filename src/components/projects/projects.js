import React from "react"
import { Link } from "gatsby"
import { PROJECTS } from "../../config/projects"

export default function Projects() {
  return (
    <section className="resume-section flex p-3 p-lg-5">
      <div className="w-full" id="projects">
        <h2 className="mb-0 mb-lg-5 text-primary">Projects</h2>
        <div className="workContainer">
          <ul className="grid w-full list-none grid-cols-1 gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <li key={project.slug} className="flex w-full flex-col items-center">
                <Link
                  to={`/projects/${project.slug}/`}
                  className="hoverLift group block w-full max-w-56 rounded text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warning"
                >
                  <img
                    alt={project.imageAlt}
                    src={project.imageSrc}
                    className="workThumbnail hoverShadow clickPressDown mb-2 max-h-full w-auto max-w-full"
                  />
                  <h3 className="blue group-hover:text-warning">{project.title}</h3>
                  {project.outcome && <p className="mt-1">{project.outcome}</p>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
