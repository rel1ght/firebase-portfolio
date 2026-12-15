import React from "react"
import SectionHeading from "./sectionHeading"
import Reveal from "./reveal"

export default function Education() {
  return (
    <>
      <section id="education" className="section-shell flex items-center">
        <div className="w-full">
          <SectionHeading eyebrow="Background" title="Education" />
          <Reveal>
            <div className="mb-5">
              <div className="flex flex-col justify-between md:flex-row">
                <div className="w-full">
                  <div className="mb-2 flex flex-col-reverse justify-between gap-2 xl:flex-row xl:items-center">
                    <h3 className="text-accent-hover">
                      University of Nebraska at Omaha
                    </h3>
                    <p className="shrink-0 text-info">August 2017 - May 2020</p>
                  </div>
                  <div>
                    <div className="-mb-1 font-display text-2xl font-medium text-success uppercase">
                      Bachelor of Science in IT Innovation
                    </div>
                    <div>
                      <p className="text-success">
                        Emphasis Graphic and UX Design
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-1">
                <p>
                  IT Innovation is a unique degree that combines product
                  design, entrepreneurship, computer science, and a personal
                  focus. My focus was in graphic and UX design. The major
                  prioritizes teaching creative thought, design thinking, and
                  software development to create innovative solutions.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="flex flex-col justify-between md:flex-row">
              <div className="w-full">
                <div className="mb-2 flex flex-col-reverse justify-between gap-2 xl:flex-row xl:items-center">
                  <h3 className="text-accent-hover">Utah Valley University</h3>
                  <p className="shrink-0 text-info">
                    August 2014 - December 2015
                  </p>
                </div>
                <div className="mb-3">
                  <div className="-mb-1 font-display text-2xl font-medium text-success uppercase">
                    Bachelor of Fine Arts
                  </div>
                  <div>
                    <p className="text-success">Emphasis Graphic Design</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
