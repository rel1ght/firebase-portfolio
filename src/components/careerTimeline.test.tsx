import { renderToString } from "react-dom/server"
import { act } from "@testing-library/react"
import { render, screen, within, fireEvent } from "../test-utils"
import CareerTimeline from "./careerTimeline"
import {
  CAREER_TIMELINE_ENTRIES,
  TIMELINE_END_YEAR,
  TIMELINE_START_YEAR,
  getActiveCareerEntries,
} from "../config/careerTimeline"

jest.mock("framer-motion", () => {
  const React = require("react")
  const Passthrough = (tag: string) =>
    function MotionStub({
      children,
      ...props
    }: {
      children?: React.ReactNode
      [prop: string]: unknown
    }) {
      // Framer-only props must not reach the DOM element below.
      for (const framerProp of [
        "initial",
        "animate",
        "exit",
        "transition",
        "whileInView",
        "viewport",
      ]) {
        delete props[framerProp]
      }
      return React.createElement(tag, props, children)
    }
  return {
    __esModule: true,
    motion: new Proxy(
      {},
      {
        get: (_target, property) => Passthrough(String(property)),
      }
    ),
    AnimatePresence: ({ children }: { children?: React.ReactNode }) => children,
    useReducedMotion: () => false,
  }
})

function getLiveDetailPanel(): HTMLElement {
  const panel = document.querySelector<HTMLElement>('[aria-live="polite"]')
  if (!panel) {
    throw new Error("Expected the career timeline live detail panel")
  }
  return panel
}

function scrubToYear(year: number) {
  fireEvent.change(screen.getByLabelText(/career timeline year/i), {
    target: { value: String(year) },
  })
}

describe("CareerTimeline data", () => {
  test("has five entries with unique ids and ordered years", () => {
    expect(CAREER_TIMELINE_ENTRIES).toHaveLength(5)

    const entryIds = CAREER_TIMELINE_ENTRIES.map(
      (careerEntry) => careerEntry.id
    )
    expect(new Set(entryIds).size).toBe(entryIds.length)

    CAREER_TIMELINE_ENTRIES.forEach((careerEntry) => {
      expect(
        careerEntry.endYear === null ||
          careerEntry.endYear >= careerEntry.startYear
      ).toBe(true)
    })
  })

  test("keeps the current biBerk role open-ended and the others dated", () => {
    const biBerkEntry = CAREER_TIMELINE_ENTRIES.find(
      (careerEntry) => careerEntry.id === "biberk-ux-designer"
    )
    if (!biBerkEntry) {
      throw new Error("Expected the biBerk career timeline entry")
    }

    expect(biBerkEntry.endYear).toBeNull()
    expect(biBerkEntry.startYear).toBe(2023)
    expect(
      CAREER_TIMELINE_ENTRIES.filter(
        (careerEntry) => careerEntry.endYear === null
      )
    ).toHaveLength(1)
    expect(TIMELINE_START_YEAR).toBe(2014)
    expect(TIMELINE_END_YEAR).toBe(2026)
  })

  test("derives active entries by inclusive year", () => {
    expect(
      getActiveCareerEntries(2019).map((careerEntry) => careerEntry.id)
    ).toEqual(["uno-bs-it-innovation", "college-of-education-student-worker"])
    expect(getActiveCareerEntries(2016)).toEqual([])
    expect(
      getActiveCareerEntries(2024).map((careerEntry) => careerEntry.id)
    ).toEqual(["biberk-ux-designer"])
  })
})

describe("CareerTimeline", () => {
  afterEach(() => {
    jest.useRealTimers()
  })

  test("prerenders the end year so static markup is deterministic", () => {
    const staticMarkup = renderToString(<CareerTimeline />).replace(
      /<!-- -->/g,
      ""
    )

    expect(staticMarkup).toContain(`value="2026"`)
    expect(staticMarkup).toContain("Active during 2026")
    expect(staticMarkup).toContain("UX Designer at biBerk")
  })

  test("shows the UNO degree and student worker role for 2019", () => {
    render(<CareerTimeline />)

    scrubToYear(2019)

    const liveDetailPanel = getLiveDetailPanel()
    expect(
      within(liveDetailPanel).getByText(/Active during 2019/)
    ).toBeInTheDocument()
    expect(liveDetailPanel.textContent).toContain(
      "Bachelor of Science in IT Innovation at University of Nebraska at Omaha"
    )
    expect(liveDetailPanel.textContent).toContain(
      "Office of Technology Student Worker at College of Education at U.N.O."
    )
    expect(liveDetailPanel.textContent).toContain(
      "3 of 5 roles and degrees had started by 2019"
    )
    expect(screen.getByLabelText(/career timeline year/i)).toHaveValue("2019")
  })

  test("shows an honest gap message for 2016", () => {
    render(<CareerTimeline />)

    scrubToYear(2016)

    const liveDetailPanel = getLiveDetailPanel()
    expect(liveDetailPanel.textContent).toContain(
      "Between degrees — no active role or degree this year"
    )
    expect(liveDetailPanel.textContent).toContain(
      "1 of 5 roles and degrees had started by 2016"
    )
  })

  test("shows only biBerk for 2024", () => {
    render(<CareerTimeline />)

    scrubToYear(2024)

    const liveDetailPanel = getLiveDetailPanel()
    expect(liveDetailPanel.textContent).toContain("Active during 2024")
    expect(liveDetailPanel.textContent).toContain("UX Designer at biBerk")
    expect(liveDetailPanel.textContent).not.toContain("HTI Labs")
    expect(liveDetailPanel.textContent).not.toContain("Bachelor of Science")
  })

  test("marks only segments active in the selected year as pressed and full opacity", () => {
    render(<CareerTimeline />)

    scrubToYear(2019)

    const unoDegreeSegment = screen.getByRole("button", {
      name: /UNO degree: Bachelor of Science/i,
    })
    const collegeOfEducationSegment = screen.getByRole("button", {
      name: /College of Ed: Office of Technology/i,
    })
    const biberkSegment = screen.getByRole("button", {
      name: /biBerk: UX Designer/i,
    })

    expect(unoDegreeSegment).toHaveAttribute("aria-pressed", "true")
    expect(collegeOfEducationSegment).toHaveAttribute("aria-pressed", "true")
    expect(unoDegreeSegment.className).not.toContain("opacity-40")
    expect(collegeOfEducationSegment.className).not.toContain("opacity-40")

    expect(biberkSegment).toHaveAttribute("aria-pressed", "false")
    expect(biberkSegment.className).toContain("opacity-40")
  })

  test("clicking a segment jumps to its start year", () => {
    render(<CareerTimeline />)

    fireEvent.click(
      screen.getByRole("button", { name: /HTI Labs: UX Designer/i })
    )

    expect(screen.getByLabelText(/career timeline year/i)).toHaveValue("2020")
    expect(screen.queryByText(/active during 2020/i)).toBeInTheDocument()
  })

  test("play advances one year per tick and stops at the end year", () => {
    jest.useFakeTimers()
    render(<CareerTimeline />)

    scrubToYear(2025)
    fireEvent.click(
      screen.getByRole("button", { name: /play career timeline/i })
    )

    act(() => {
      jest.advanceTimersByTime(900)
    })

    expect(screen.getByLabelText(/career timeline year/i)).toHaveValue("2026")
    expect(
      screen.getByRole("button", { name: /play career timeline/i })
    ).toBeInTheDocument()

    act(() => {
      jest.advanceTimersByTime(2700)
    })

    expect(screen.getByLabelText(/career timeline year/i)).toHaveValue("2026")
  })

  test("manual scrubbing pauses playback", () => {
    jest.useFakeTimers()
    render(<CareerTimeline />)

    scrubToYear(2024)
    fireEvent.click(
      screen.getByRole("button", { name: /play career timeline/i })
    )

    act(() => {
      jest.advanceTimersByTime(900)
    })
    expect(screen.getByLabelText(/career timeline year/i)).toHaveValue("2025")

    scrubToYear(2019)

    act(() => {
      jest.advanceTimersByTime(4500)
    })

    expect(screen.getByLabelText(/career timeline year/i)).toHaveValue("2019")
    expect(
      screen.getByRole("button", { name: /play career timeline/i })
    ).toBeInTheDocument()
  })
})
