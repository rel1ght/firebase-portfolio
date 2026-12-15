import type { CSSProperties } from "react"
import { Tooltip } from "react-tooltip"
import { FaExternalLinkAlt, FaQuestionCircle } from "react-icons/fa"
import ImageCarousel from "../../imageCarousel"

// Inline style because react-tooltip owns the element the styles land on.
const TOOLTIP_STYLE: CSSProperties = {
  backgroundColor: "var(--surface)",
  color: "var(--text)",
  fontSize: "0.7rem",
  maxWidth: "20rem",
  lineHeight: "1rem",
  filter: "drop-shadow(0px 0.2rem 0.8rem rgba(0,0,0,0.4))",
}

export default function SakiContent() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex w-full flex-col items-center">
        <p className="mb-1 w-full max-w-4xl px-4 text-center font-display text-[3.5rem] font-bold text-heading">
          Omaha SAKI Dashboard
        </p>
        <div className="mb-4 w-full max-w-4xl px-4 text-center">
          <p className="font-display font-bold text-success uppercase">
            A public information page to increase awareness and accountability
          </p>
        </div>
      </div>
      <div className="mx-auto mt-2 max-w-7xl px-4">
        <div className="flex w-full flex-wrap">
          <div className="my-2 w-full">
            <h2 className="text-accent-hover text-center text-base">
              See the full SAKI Dashboard at{" "}
              <a href="https://omaha-saki.htilabs.org">
                omaha-saki.htilabs.org{" "}
                <FaExternalLinkAlt aria-hidden="true" className="pl-1" />
              </a>
            </h2>
          </div>
        </div>
        <div className="flex w-full flex-wrap">
          <div className="mx-auto mb-2 w-full max-w-4xl px-4">
            <ImageCarousel
              label="Omaha SAKI Dashboard screenshots"
              className="mb-5"
              images={[
                "/img/saki-funnel.gif",
                "/img/saki-donut.gif",
                "/img/saki-bar.gif",
                "/img/saki-questions.gif",
                "/img/saki-numbers.png",
                "/img/saki-top.png",
              ]}
            />
          </div>
        </div>

        <div className="flex w-full flex-wrap">
          <div className="w-full">
            <p>
              Thousands of sexual assault kits submitted to police have never
              been tested. They potentially contain D.N.A. of the perpetrator,
              which not only can help in individual cases, but can also be used
              to identify serial sexual assaulters. Despite that, due to time,
              resources, but most of all priorities, police departments across
              the country have let them pile up, often for years. The Sexual
              Assault Kit Initiative (SAKI), is a grant program to accelerate
              the testing of unsubmitted kits. Part of the grant requirements
              are to include an online public accountability dashboard, in order
              to document progress and link to resources for victims. HTI Labs
              agreed to set up and host the site for the City of Omaha, and the
              responsibility for creating it was assigned to me.
            </p>
            <p className="mt-3">
              Due to tight time constraints and other responsibilities, I only
              had hours to build it. I still wanted to do the project justice,
              so I decided to push myself and see what I could do in the time
              allotted. I focused on three goals:
            </p>
            <div className="p-3 md:p-5">
              <div className="mb-4">
                <h2 className="text-accent-hover text-base">
                  Goal 1: Present the provided information in a
                  quickly-scannable way.
                </h2>
                <p>
                  The primary audience of this subject matter has often
                  experienced it themselves, and it's common for the abuser to
                  live in the same home. Because of that, it's key to make
                  what's important fast to find - there could only be a short
                  time to do so unwatched. That's why I made sure to place two
                  items near the top: resources for survivors, and a quick exit
                  button.
                </p>
                <div className="flex w-full flex-wrap justify-around">
                  <div className="w-1/2 md:w-1/3">
                    <img
                      className="max-h-full w-auto max-w-full rounded"
                      src="/img/saki-resources.jpg"
                      alt=""
                      loading="lazy"
                    />
                    <p className="text-lg text-text text-center">
                      Resources for Survivors
                    </p>
                  </div>
                  <div className="w-1/2 md:w-1/3">
                    <div className="flex w-full flex-wrap justify-center">
                      <div className="flex w-full justify-center">
                        <img
                          className="max-h-full w-auto max-w-full rounded"
                          src="/img/saki-quick-exit.jpg"
                          alt=""
                          loading="lazy"
                        />
                      </div>
                      <div className="w-full">
                        <p
                          id="quickExitTooltip"
                          className="text-lg text-text text-center"
                        >
                          Quick Exit
                          <div className="ml-2 hidden lg:inline-block">
                            <Tooltip
                              positionStrategy="fixed"
                              anchorSelect="#quickExitTooltip"
                              place="top"
                              offset={30}
                              style={TOOLTIP_STYLE}
                            >
                              I wasn't the one to think of this! It's a common
                              feature on sites dealing with domestic or sexual
                              assault
                            </Tooltip>
                            <div className="relative mr-4 inline-block cursor-pointer">
                              <FaQuestionCircle
                                aria-hidden="true"
                                className="absolute -top-[10px] right-[calc(-1rem-10px)] h-full box-content border-[10px] border-transparent"
                              />
                            </div>
                          </div>
                        </p>
                        <p className="text-text-muted -mt-4 text-center">
                          <small>(opens weather search)</small>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mb-4">
                <h2 className="text-accent-hover text-base">
                  Goal 2: Include password-protected content for commitee
                  members (a grant requirement)
                </h2>
                <div className="flex w-full flex-wrap justify-between">
                  <div className="w-full md:w-1/2">
                    <p>
                      It was important for the authentication method to be truly
                      secure, because the information being protected was
                      sensitive and personal. That either meant a backend or an
                      api integration. Using a 3rd party api wasn't feasible due
                      to grant requirements, so I used NEXT.js to quickly set up
                      an authentication route. The default styling is admittedly
                      ugly, but it works! There were higher priorities than
                      sprucing up the login page.
                    </p>
                  </div>
                  <div className="flex w-full justify-center md:w-[42%]">
                    <img
                      className="max-h-full w-auto max-w-full rounded"
                      src="/img/saki-auth.jpg"
                      alt="SAKI dashboard login page"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="flex w-full justify-center" />
              </div>
              <div className="mb-4">
                <h2 className="text-accent-hover text-base">
                  Goal 3: Turn the spreadsheets representing the project's
                  progress into intuitive, quickly-updatable graphs
                </h2>
                <p className="-mt-2">
                  This was by far the most enjoyable part to make. Using an
                  interactive data-vis library, I created graphs to illustrate
                  the project's progress. I spent a large chunk of the overall
                  time ensuring that they'd be easy for others to update, to
                  help ensure that the information would be updated. All it
                  takes is a drag-and-drop of the fresh data files. The site
                  handles reading, interpreting, and displaying new information
                  automatically.
                </p>
                <div className="flex w-full flex-wrap justify-around">
                  <div className="w-full md:w-5/12">
                    <img
                      className="max-h-full w-auto max-w-full rounded"
                      src="/img/saki-funnel.jpg"
                      alt="SAKI progress funnel graph"
                      loading="lazy"
                    />
                  </div>
                  <div className="w-full md:w-5/12">
                    <img
                      className="max-h-full w-auto max-w-full rounded"
                      src="/img/saki-donut.jpg"
                      alt="SAKI progress donut graph"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3">
              The most rewarding part of this project was watching the funnel
              grow wider over time. It meant that kits, some of which had been
              sitting for nearly a decade, were finally being processed. One
              thing that the data has shown is that of the kits with usable
              D.N.A. <strong>50% match existing records</strong>. That means
              that serial offenders are being identified, and hopefully it means
              they can held accountable. Better late than never.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
