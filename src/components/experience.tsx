import SectionHeading from "./sectionHeading"
import Reveal from "./reveal"
import CareerTimeline from "./careerTimeline"
import {
  DESIGN_SYSTEM_COMPONENT_COUNT,
  ENTERPRISE_WEB_APP_COUNT,
  DESIGN_SYSTEM_ENGINEER_COUNT,
  DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION,
  FRONTEND_BUNDLE_SIZE_REDUCTION,
  BUILD_PIPELINE_SPEEDUP,
  BILLING_TOOLS_MONTHLY_USER_COUNT,
} from "../config/metrics"

const collegeOfEdExperience = {
  startDate: "June 2018",
  endDate: "May 2020",
  positionName: "Office of Technology Student Worker",
  employerName: "College of Education at U.N.O.",
  bulletPoints: [
    "Led a redesign of a custom operating system and deployment methods for hundreds of workstations",
    "Researched experimental applications of virtual reality used in learning environments",
    "Designed web and print graphics for college-wide communications",
    "Wrote programs to automate repetitive tasks and reduce human error",
    "Engineered and deployed servers used in highly connected operation critical environments",
  ],
}

const htiLabsExperience = {
  startDate: "September 2020",
  endDate: "January 2023",
  positionName: "UX Designer / Frontend Developer",
  employerName: "HTI Labs",
  bulletPoints: [
    "Steered all stages of the iterative design process across multiple projects, adhering to client needs, code restraints, and design principles",
    "Created wireframes, storyboards, and prototypes to structure effective user experience",
    "Refined UI component library  and style guide to better match the company brand identity and overall usability",
    "Demonstrated design and code work to external clients and partners, incorporating feedback into product",
    "Functioned as part of a multi-disciplinary team which blended self-managed autonomy with team coordination",
    "Communicated coding logic and design decisions during daily stand-ups to ensure understanding and buy-in",
    "Architected the frontend of a product that scaled from proof-of-concept to fully-fledged platform",
    "Managed code cleanliness and promoted best practices through PR reviews, testing, and extensive documentation",
    "Squashed bugs and solved issues with creativity and perseverance while adhering to an aggressive timeline",
  ],
}

const biberkExperience = {
  startDate: "May 2023",
  endDate: "Current",
  positionName: "UX Designer",
  employerName: "biBerk",
  bulletPoints: [
    `Led the development of a cross-framework design system spanning ${DESIGN_SYSTEM_COMPONENT_COUNT} components used in ${ENTERPRISE_WEB_APP_COUNT} enterprise web apps, improving consistency and reducing duplicated UI logic across ${DESIGN_SYSTEM_ENGINEER_COUNT} engineers`,
    `Reduced design-to-development turnaround by ${DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION} through a Figma-to-code token system and streamlined handoff workflows`,
    `Cut frontend bundle size by ${FRONTEND_BUNDLE_SIZE_REDUCTION} through tree-shaking, code-splitting, and custom build tooling`,
    `Improved build pipeline speed ${BUILD_PIPELINE_SPEEDUP} by implementing custom CI/CD pipelines and caching strategies`,
    `Conducted user interviews, created journey maps, and prototyped new billing tools, reducing task time for ${BILLING_TOOLS_MONTHLY_USER_COUNT} monthly users and increasing satisfaction scores`,
    "Collaborated with stakeholders, product, and vendors to create visual presentations for product roadmap initiatives",
    "Worked closely with frontend developers and architects to help implement designs as needed",
  ],
}

export default function Experience() {
  return (
    <>
      <section
        id="experience"
        className="section-shell flex justify-center bg-canvas"
      >
        <div className="w-full">
          <SectionHeading eyebrow="Work history" title="Experience" />
          <p className="mb-8 text-sm font-semibold tracking-wide text-text">
            biBerk · HTI Labs · University of Nebraska Omaha
          </p>
          <CareerTimeline />
          <ExperienceItem {...biberkExperience} />
          <ExperienceItem {...htiLabsExperience} />
          <ExperienceItem {...collegeOfEdExperience} />
        </div>
      </section>
    </>
  )
}

interface ExperienceItemProps {
  startDate: string
  endDate: string
  positionName: string
  employerName: string
  bulletPoints?: string[]
}

function ExperienceItem({
  startDate,
  endDate,
  positionName,
  employerName,
  bulletPoints = [],
}: ExperienceItemProps) {
  return (
    <Reveal>
      <article className="mb-5 rounded-theme border border-text/10 bg-surface p-6">
        <div className="flex flex-col-reverse justify-between gap-2 xl:flex-row xl:items-center">
          <h3 className="text-accent-hover">{positionName}</h3>
          <p className="shrink-0 text-info">
            {startDate} - {endDate}
          </p>
        </div>
        <div className="mb-3 font-display text-2xl font-medium text-success uppercase">
          {employerName}
        </div>
        <ul>
          {bulletPoints.map((bulletPoint) => (
            <li className="pb-3" key={JSON.stringify(bulletPoint)}>
              {bulletPoint}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}
