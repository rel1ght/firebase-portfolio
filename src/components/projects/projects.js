import React from "react"
import { Link } from "gatsby"
import { PROJECTS } from "../../config/projects"
import SectionHeading from "../sectionHeading"
import ProjectImage from "./projectImage"

export default function Projects() {
  return (
    <section className="section-shell flex">
      <div className="w-full" id="projects">
        <SectionHeading eyebrow="Selected work" title="Projects" />
        <ul className="grid w-full list-none grid-cols-1 gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <li
              key={project.slug}
              className="flex w-full flex-col items-center"
            >
              <Link
                to={`/projects/${project.slug}/`}
                className="group block w-full max-w-56 rounded text-center transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <ProjectImage
                  slug={project.slug}
                  alt={project.imageAlt}
                  variant="card"
                  className="mb-2 block w-full"
                  imgClassName="cursor-pointer rounded border-2 border-transparent brightness-[80%] grayscale-[50%] shadow-[0_5px_5px_1px_black] transition group-hover:brightness-100 group-hover:grayscale-0 hover:brightness-100 hover:grayscale-0 active:translate-y-0.5"
                />
                <h3 className="text-info group-hover:text-accent">
                  {project.title}
                </h3>
                {project.outcome && <p className="mt-1">{project.outcome}</p>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
