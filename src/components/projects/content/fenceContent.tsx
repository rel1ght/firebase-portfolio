import ImageCarousel from "../../imageCarousel"
import { FaDownload } from "react-icons/fa"
function FenceContent() {
  return (
    <>
      <div className="flex flex-col items-center">
        <div className="flex w-full flex-col items-center">
          <p className="mb-1 w-full max-w-4xl px-4 text-center font-display text-[3.5rem] font-bold text-heading">
            Fence
          </p>
          <div className="mb-4 w-full max-w-4xl px-4 text-center">
            <p className="font-display font-bold text-success uppercase">
              A tool to enhance the online artist experience
            </p>
          </div>
        </div>
        <div className="flex w-full flex-wrap">
          <div className="mx-auto mb-2 w-full max-w-4xl px-4">
            <ImageCarousel
              label="Fence screenshots"
              className="mb-5"
              images={[
                "/img/fencemockup2.jpg",
                "/img/fencemockup1.jpg",
                "/img/fenceportfolio.jpg",
                "/img/fencedashboard.jpg",
                "/img/fencebrand.jpg",
                "/img/fencefulllogo.jpg",
              ]}
            />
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
              <h2 className="text-accent-hover mt-3 text-base">The Premise:</h2>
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
              <h2 className="text-accent-hover mt-3 text-base">The Problem:</h2>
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
                    alt="Art from Katie Holmes, an example of copied artwork"
                    loading="lazy"
                  />
                  <p className="mt-1 text-center text-sm">
                    Art from Katie Holmes. Image from boredpanda.com
                  </p>
                </div>
              </div>
              <h2 className="text-accent-hover mt-3 text-base">
                The Solution:
              </h2>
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
            <span className="rounded">
              <a
                target="_blank"
                href="/img/Fence Case Study.pdf"
                rel="noreferrer"
                className="text-info mx-auto inline-flex cursor-pointer items-center rounded-lg border-2 border-info bg-transparent px-4 py-2 text-lg hover:bg-info/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Fence Case Study
                <FaDownload aria-hidden="true" className="ml-1 pl-1" />
              </a>
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
export default FenceContent
