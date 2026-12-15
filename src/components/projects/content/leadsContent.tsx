import { FaExternalLinkAlt } from "react-icons/fa"
export default function LeadsContent() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex w-full flex-col items-center">
        <p className="mb-1 w-full max-w-4xl px-4 text-center font-display text-[3.5rem] font-bold text-heading">
          LEADS
        </p>
        <div className="mb-4 w-full max-w-4xl px-4 text-center">
          <p className="font-display font-bold text-success uppercase">
            A platform to identify, investigate, and dismantle online human
            trafficking rings
          </p>
        </div>
      </div>
      <div className="mx-auto mt-2 max-w-7xl px-4">
        <div className="flex w-full flex-wrap">
          <div className="mb-4 mt-2 w-full">
            <h2 className="text-accent-hover text-center text-base">
              I can't include pictures or specifics online, but I'd love to talk
              about LEADS in person! In the meantime, you can read more about
              LEADS and HTI Labs at{" "}
              <a href="https://htilabs.org/leads/">
                htilabs.org{" "}
                <FaExternalLinkAlt aria-hidden="true" className="pl-1" />
              </a>
            </h2>
          </div>
        </div>
        <div className="flex w-full flex-wrap">
          <div className="w-full">
            <p>
              Millions of commercial sex ads are posted every day. Some of them,
              a lot of them, aren't posted by the people they advertise. They're
              posted by a human trafficker, who makes the decisions about who
              their victims see, how often they work, and for how much. Often
              the trafficker is part of a larger operation, that shuffles
              victims from city to city in order to keep them isolated and
              dependent. Operations like that take steps to obscure themselves.
              The problem is, so does every voluntary sex worker. It's
              dangerous, and not just because it's usually illegal.
            </p>
            <p className="mt-3">
              The challenge then is to sift through mountains of intentionally
              confusing information in order to identify likely human
              trafficking rings. That way, investigative effort can be focused
              on bringing traffickers to justice, instead of targeting
              clandestine but otherwise innocuous sex workers. That's what LEADS
              does, which has been my focus for the past few years.
            </p>
            <p className="mt-3">
              I was tasked with designing the user interface and developing the
              frontend using React and Material UI. I saw the project through
              initial brainstorming meetings all the way to production release.
              I used every UX technique I knew, like wireframing, journey
              mapping, and user testing. I also helped to build advanced
              features like an interactive network visualization. LEADS is now
              being used across the country, by organizations like Homeland
              Security and state taskforces, and has already proven itself a
              valuable tool in taking down real trafficking operations. It was a
              monumental undertaking, but the amount of personal growth I
              experienced as a result, not to mention the satisfaction in making
              a real-world impact, was well worth it.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
