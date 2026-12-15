import {
  DESIGN_SYSTEM_COMPONENT_COUNT,
  ENTERPRISE_WEB_APP_COUNT,
} from "./metrics"

// Year granularity is deliberate: the degree and role sections below carry
// the exact months, while the scrubber steps one year at a time so a year
// with two entries reads as "both active during that year", never as a
// claim about overlapping months.
export const TIMELINE_START_YEAR = 2014
export const TIMELINE_END_YEAR = 2026

export type CareerEntryKind = "education" | "work"

export interface CareerEntry {
  id: string
  kind: CareerEntryKind
  shortLabel: string
  title: string
  organization: string
  startYear: number
  startLabel: string
  endYear: number | null
  summary: string
}

export const CAREER_TIMELINE_ENTRIES: CareerEntry[] = [
  {
    id: "uvu-bfa",
    kind: "education",
    shortLabel: "UVU",
    title: "Bachelor of Fine Arts",
    organization: "Utah Valley University",
    startYear: 2014,
    startLabel: "August 2014",
    endYear: 2015,
    summary: "Bachelor of Fine Arts with an emphasis in graphic design.",
  },
  {
    id: "uno-bs-it-innovation",
    kind: "education",
    shortLabel: "UNO degree",
    title: "Bachelor of Science in IT Innovation",
    organization: "University of Nebraska at Omaha",
    startYear: 2017,
    startLabel: "August 2017",
    endYear: 2020,
    summary:
      "IT Innovation degree combining design thinking and software development, with a focus on graphic and UX design.",
  },
  {
    id: "college-of-education-student-worker",
    kind: "work",
    shortLabel: "College of Ed",
    title: "Office of Technology Student Worker",
    organization: "College of Education at U.N.O.",
    startYear: 2018,
    startLabel: "June 2018",
    endYear: 2020,
    summary:
      "Led a redesign of workstation operating system deployment and researched virtual reality in learning environments.",
  },
  {
    id: "hti-labs-ux-frontend",
    kind: "work",
    shortLabel: "HTI Labs",
    title: "UX Designer / Frontend Developer",
    organization: "HTI Labs",
    startYear: 2020,
    startLabel: "September 2020",
    endYear: 2023,
    summary:
      "Steered the iterative design process and architected a frontend that grew from proof of concept to a full platform.",
  },
  {
    id: "biberk-ux-designer",
    kind: "work",
    shortLabel: "biBerk",
    title: "UX Designer",
    organization: "biBerk",
    startYear: 2023,
    startLabel: "May 2023",
    endYear: null,
    summary: `Led a cross-framework design system spanning ${DESIGN_SYSTEM_COMPONENT_COUNT} components used in ${ENTERPRISE_WEB_APP_COUNT} enterprise web apps.`,
  },
]

// A null end year means the entry is current, so it runs to the end of the
// timeline rather than ending at its start year.
export function getCareerEntryEndYear(careerEntry: CareerEntry): number {
  return careerEntry.endYear ?? TIMELINE_END_YEAR
}

export function isCareerEntryActiveInYear(
  careerEntry: CareerEntry,
  year: number
): boolean {
  return (
    careerEntry.startYear <= year && year <= getCareerEntryEndYear(careerEntry)
  )
}

export function getActiveCareerEntries(year: number): CareerEntry[] {
  return CAREER_TIMELINE_ENTRIES.filter((careerEntry) =>
    isCareerEntryActiveInYear(careerEntry, year)
  )
}

export function getStartedCareerEntryCount(year: number): number {
  return CAREER_TIMELINE_ENTRIES.filter(
    (careerEntry) => careerEntry.startYear <= year
  ).length
}
