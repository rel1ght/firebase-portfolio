import React from "react"
import AwesomeSlider from "react-awesome-slider"
import "react-awesome-slider/dist/styles.css"
import { FaDownload } from "react-icons/fa"
import Ripples from "react-ripples"
function FenceContent() {
  return (
    <>
      <div className="flex flex-col items-center">
        <div className="flex w-full flex-col items-center">
          <h2 className="mb-1 w-full max-w-4xl px-4 text-center">Fence</h2>
          <div className="mb-4 w-full max-w-4xl px-4 text-center">
            <h6 className="text-success uppercase">
              A tool to enhance the online artist experience
            </h6>
          </div>
        </div>
        <div className="flex w-full flex-wrap">
          <div className="[&_.awssld__content>img]:object-contain [&_.awssld__content]:bg-transparent mx-auto mb-2 w-full max-w-4xl px-4">
            <AwesomeSlider className="mb-5">
              <div data-src="/img/fencemockup2.jpg" />
              <div data-src="/img/fencemockup1.jpg" />
              <div data-src="/img/fenceportfolio.jpg" />
              <div data-src="/img/fencedashboard.jpg" />
              <div data-src="/img/fencebrand.jpg" />
              <div data-src="/img/fencefulllogo.jpg" />
            </AwesomeSlider>
          </div>
        </div>
        <div className="mx-auto mt-2 max-w-7xl px-4">
          <div className="flex w-full flex-wrap">
            <div className="w-full">
              <p>
                Fence was created in late 2018 as a case study in web design. It
                set out to address the issues artists face when trying to sell
                their work online.
              </p>
              <h5 className="text-accent mt-3">The Premise:</h5>
              <p>
                Online shops such as Redbubble and Society6 offer digital
                artists a fantastic opportunity to reach a wide audience and put
                their work on everything from pillows to stickers, without
                having to worry about logistics.
              </p>
              <p>
                Each time an item is purchased, the marketplace will handle the
                printing, shipping, and payment without the artist having to do
                anything. In return, the marketplace takes a percentage of the
                sale.
              </p>
              <h5 className="text-accent mt-3">The Problem:</h5>
              <div className="flex w-full flex-wrap">
                <div className="w-full md:w-1/2">
                  <p>
                    The process for the artist isn't as easy as it first seems.
                    Creating a successful business often means setting up
                    multiple accounts tailored to different audiences, and
                    duplicating those accounts on multiple sites. Also, the
                    easiest part, posting artwork, ends up creating major
                    hurdles. With the low barrier to entry marketplaces get
                    saturated with art, and it's tough to stand out. If an
                    artist does manage to stand out, their work is quickly
                    copied and sometimes outright stolen by other online
                    artists, or even by{" "}
                    <a
                      target="_blank"
                      href="https://www.boredpanda.com/people-caught-copying-plagiarism-stealing-art-knockoffs/"
                      rel="noreferrer"
                    >
                      large companies.
                    </a>
                  </p>
                  <p>
                    Trying to manage so many different accounts and protect each
                    from copyright infringement can quickly become a full-time
                    job in its own right, and that leaves little time to
                    actually do what the artist loves: create.
                  </p>
                </div>
                <div className="w-full md:w-1/2">
                  <img
                    className="max-h-full w-auto max-w-full rounded"
                    src="/img/fencecopyrightviolation.jpg"
                    alt=""
                  />
                  <p className="mt-1 text-center text-sm">
                    Art from Katie Holmes. Image from boredpanda.com
                  </p>
                </div>
              </div>
              <h5 className="text-accent mt-3">The Solution:</h5>
              <p className="text-lg text-text">
                Give the online artist one place where they can manage all of
                their accounts at once.
              </p>
              <p>
                Create a place where the artist can add art, write replies,
                analyze engagement, organize shops, and report copyright
                infringement, in multiple marketplaces, at the same time. Pair
                that with image recognition/content detection to catch copycats.
                The result is Fence.
              </p>
              <p>
                With the idea for Fence in mind I took the concept through the
                full design process. I created thumbnails, personas, wireframes,
                prototypes, a style guide, a logo, and eventually a polished
                mockup. Who knows, maybe someday I'll get around to coding it
                too! The full process is documented in the final report, which
                can be downloaded using the link below.
              </p>
            </div>
          </div>
          <div className="mb-4 mt-3 flex w-full flex-wrap justify-center">
            <Ripples className="rounded">
              <a
                target="_blank"
                href="/img/Fence Case Study.pdf"
                rel="noreferrer"
              >
                <button
                  type="button"
                  className="text-info mx-auto inline-flex cursor-pointer items-center rounded-lg border-2 border-info bg-transparent px-4 py-2 text-lg hover:bg-info/10"
                >
                  Fence Case Study
                  <FaDownload className="ml-1 pl-1" />
                </button>
              </a>
            </Ripples>
          </div>
        </div>
      </div>
    </>
  )
}
export default FenceContent
