import { useEffect, useState, type ChangeEvent } from "react"
import { useReducedMotion } from "framer-motion"
import Reveal from "./reveal"
import type { CareerEntry, CareerEntryKind } from "../config/careerTimeline"
import {
  CAREER_TIMELINE_ENTRIES,
  TIMELINE_END_YEAR,
  TIMELINE_START_YEAR,
  getActiveCareerEntries,
  getCareerEntryEndYear,
  getStartedCareerEntryCount,
  isCareerEntryActiveInYear,
} from "../config/careerTimeline"

const CAREER_TIMELINE_YEAR_INPUT_ID = "career-timeline-year"
const CAREER_TIMELINE_REDUCED_MOTION_NOTE_ID =
  "career-timeline-reduced-motion-note"
const PLAY_INTERVAL_MS = 900

// Work reuses the success fill and education the info fill from the skills
// pills, so kind reads the same way across sections.
const KIND_SEGMENT_CLASS_NAME: Record<CareerEntryKind, string> = {
  work: "bg-success text-canvas",
  education: "bg-info text-canvas",
}

function clampTimelineYear(year: number): number {
  return Math.min(Math.max(year, TIMELINE_START_YEAR), TIMELINE_END_YEAR)
}

export default function CareerTimeline() {
  const shouldReduceMotion = useReducedMotion()
  // The end year is the prerendered guess because the static build cannot
  // know the reader's clock; the effect below swaps in the real current
  // year after mount, clamped to the timeline, so hydration never has to
  // reconcile two server guesses.
  const [selectedYear, setSelectedYear] = useState(TIMELINE_END_YEAR)
  const [isPlaying, setIsPlaying] = useState(false)

  const activeCareerEntries = getActiveCareerEntries(selectedYear)
  const startedCareerEntryCount = getStartedCareerEntryCount(selectedYear)
  const timelineYearSpan = TIMELINE_END_YEAR - TIMELINE_START_YEAR + 1

  useEffect(() => {
    setSelectedYear(clampTimelineYear(new Date().getFullYear()))
  }, [])

  useEffect(() => {
    if (!isPlaying) {
      return undefined
    }
    // Playback moves the year on its own schedule, which is motion, so a
    // reduced-motion reader keeps manual scrubbing only.
    if (shouldReduceMotion || selectedYear >= TIMELINE_END_YEAR) {
      setIsPlaying(false)
      return undefined
    }
    const playIntervalId = setInterval(() => {
      setSelectedYear((previousYear) =>
        Math.min(previousYear + 1, TIMELINE_END_YEAR)
      )
    }, PLAY_INTERVAL_MS)
    return () => clearInterval(playIntervalId)
  }, [isPlaying, selectedYear, shouldReduceMotion])

  function handleYearChange(event: ChangeEvent<HTMLInputElement>) {
    // Manual scrubbing takes over from playback so the year stays where
    // the reader put it instead of drifting on the next tick.
    setIsPlaying(false)
    setSelectedYear(Number(event.target.value))
  }

  function handlePlayPauseClick() {
    if (isPlaying) {
      setIsPlaying(false)
      return
    }
    if (shouldReduceMotion) {
      return
    }
    // Restarting from the first year keeps Play useful at the end of the
    // track instead of leaving a dead button on the final year.
    if (selectedYear >= TIMELINE_END_YEAR) {
      setSelectedYear(TIMELINE_START_YEAR)
    }
    setIsPlaying(true)
  }

  function handleSegmentClick(careerEntry: CareerEntry) {
    setIsPlaying(false)
    setSelectedYear(careerEntry.startYear)
  }

  return (
    <Reveal>
      <div className="mb-8 rounded-theme border border-text/10 bg-surface p-6">
        <h3 className="mb-2 text-xl">Career timeline</h3>
        <p className="mb-5 text-sm text-text-muted">
          Scrub through the years to see which degrees and roles were active
          during each one. Shown by year; exact months are in the degree and
          role cards below.
        </p>

        <div className="print:hidden">
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor={CAREER_TIMELINE_YEAR_INPUT_ID}
              className="text-sm font-semibold text-heading"
            >
              Career timeline year
            </label>
            <input
              id={CAREER_TIMELINE_YEAR_INPUT_ID}
              type="range"
              min={TIMELINE_START_YEAR}
              max={TIMELINE_END_YEAR}
              step={1}
              value={selectedYear}
              onChange={handleYearChange}
              aria-describedby={
                shouldReduceMotion
                  ? CAREER_TIMELINE_REDUCED_MOTION_NOTE_ID
                  : undefined
              }
              className="min-w-40 flex-1"
            />
            <output
              htmlFor={CAREER_TIMELINE_YEAR_INPUT_ID}
              className="min-w-12 text-center font-display text-xl text-heading"
            >
              {selectedYear}
            </output>
            <button
              type="button"
              onClick={handlePlayPauseClick}
              disabled={shouldReduceMotion ?? false}
              aria-label={
                isPlaying ? "Pause career timeline" : "Play career timeline"
              }
              aria-describedby={
                shouldReduceMotion
                  ? CAREER_TIMELINE_REDUCED_MOTION_NOTE_ID
                  : undefined
              }
              className="rounded-full border border-accent bg-transparent px-4 py-1 text-sm font-semibold text-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span aria-hidden="true">{isPlaying ? "❚❚ " : "▶ "}</span>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
          {shouldReduceMotion ? (
            <p
              id={CAREER_TIMELINE_REDUCED_MOTION_NOTE_ID}
              className="mt-2 text-xs text-text-muted"
            >
              Play is unavailable with reduced motion, so playback never moves
              the year for you — scrub the slider instead.
            </p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-text-muted">
            <span className="flex items-center gap-1">
              <span
                aria-hidden="true"
                className="inline-block h-3 w-3 rounded-full bg-success"
              />
              Work
            </span>
            <span className="flex items-center gap-1">
              <span
                aria-hidden="true"
                className="inline-block h-3 w-3 rounded-full bg-info"
              />
              Education
            </span>
          </div>
        </div>

        <div
          role="group"
          aria-label="Career timeline entries"
          className="mt-5 space-y-2"
        >
          {CAREER_TIMELINE_ENTRIES.map((careerEntry) => {
            const careerEntryEndYear = getCareerEntryEndYear(careerEntry)
            const isActiveInSelectedYear = isCareerEntryActiveInYear(
              careerEntry,
              selectedYear
            )
            // Segments span whole years, so width counts the end year as a
            // full year of the track instead of stopping at its January.
            const segmentLeftPercent =
              ((careerEntry.startYear - TIMELINE_START_YEAR) /
                timelineYearSpan) *
              100
            const segmentWidthPercent =
              ((careerEntryEndYear + 1 - careerEntry.startYear) /
                timelineYearSpan) *
              100
            return (
              <div
                key={careerEntry.id}
                className="flex items-center gap-2 sm:gap-3"
              >
                <span className="w-20 shrink-0 text-xs font-semibold text-heading sm:w-28">
                  {careerEntry.shortLabel}
                </span>
                <div className="relative h-9 flex-1">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-text/10"
                  />
                  <button
                    type="button"
                    onClick={() => handleSegmentClick(careerEntry)}
                    aria-label={`${careerEntry.shortLabel}: ${careerEntry.title} at ${careerEntry.organization}, ${careerEntry.startYear} to ${careerEntry.endYear ?? "present"} — show ${careerEntry.startYear}`}
                    aria-pressed={isActiveInSelectedYear}
                    style={{
                      left: `${segmentLeftPercent}%`,
                      width: `${segmentWidthPercent}%`,
                    }}
                    className={`absolute ${
                      isActiveInSelectedYear
                        ? "top-0 z-10 opacity-100 shadow-md ring-2 ring-heading/60"
                        : "top-1 opacity-40"
                    } h-7 overflow-hidden whitespace-nowrap rounded-full px-2 text-left text-xs font-semibold print:hidden ${KIND_SEGMENT_CLASS_NAME[careerEntry.kind]}`}
                  >
                    <span aria-hidden="true">
                      {careerEntry.startYear}–{careerEntry.endYear ?? "Present"}
                    </span>
                  </button>
                </div>
                <span className="w-16 shrink-0 text-right text-xs text-text-muted sm:w-20">
                  {careerEntry.startYear}–{careerEntry.endYear ?? "Present"}
                </span>
              </div>
            )
          })}
        </div>
        <div
          aria-hidden="true"
          className="mt-1 flex items-center gap-2 text-xs text-text-muted sm:gap-3"
        >
          <span className="w-20 shrink-0 sm:w-28" />
          <span className="flex flex-1 justify-between">
            <span>{TIMELINE_START_YEAR}</span>
            <span>{TIMELINE_END_YEAR}</span>
          </span>
          <span className="w-16 shrink-0 sm:w-20" />
        </div>

        <div
          aria-live="polite"
          className="mt-5 rounded-theme border border-text/10 bg-canvas p-4"
        >
          {activeCareerEntries.length > 0 ? (
            <>
              <p className="font-semibold text-heading">
                Active during {selectedYear}:{" "}
                {activeCareerEntries
                  .map(
                    (careerEntry) =>
                      `${careerEntry.title} at ${careerEntry.organization}`
                  )
                  .join(" · ")}
              </p>
              <ul className="mt-2 space-y-1">
                {activeCareerEntries.map((careerEntry) => (
                  <li key={careerEntry.id}>
                    {careerEntry.title} at {careerEntry.organization} —{" "}
                    {careerEntry.summary}{" "}
                    <span className="text-text-muted">
                      ({careerEntry.startLabel} –{" "}
                      {careerEntry.endYear ?? "Present"})
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className="font-semibold text-heading">
                In {selectedYear}: Between degrees — no active role or degree
                this year.
              </p>
              <p className="mt-2 text-text-muted">
                No role or degree was active during {selectedYear} at year
                granularity.
              </p>
            </>
          )}
          <p className="mt-3 text-sm text-text-muted">
            {startedCareerEntryCount} of {CAREER_TIMELINE_ENTRIES.length} roles
            and degrees had started by {selectedYear}.
          </p>
        </div>
      </div>
    </Reveal>
  )
}
