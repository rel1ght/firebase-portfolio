import { FaTrophy } from "react-icons/fa"
import SectionHeading from "./sectionHeading"
import Reveal from "./reveal"
export default function Awards() {
  return (
    <>
      <section
        // id on wrapper section because awards is too short
        id="awards"
        className="section-shell flex items-center"
      >
        <div className="w-full">
          <SectionHeading
            eyebrow="Recognition"
            title="Awards & Certifications"
          />
          <ul className="mb-0 list-none pl-0">
            <li>
              <Reveal>
                <div className="my-2 inline-flex items-start">
                  <FaTrophy
                    aria-hidden="true"
                    className="text-gold mr-2 mt-1"
                  ></FaTrophy>
                  IRB Certification
                </div>
              </Reveal>
            </li>
            <li>
              <Reveal>
                <div className="my-2 inline-flex items-start">
                  <FaTrophy
                    aria-hidden="true"
                    className="text-gold mr-2 mt-1"
                  ></FaTrophy>
                  Eagle Scout Award Recipient
                </div>
              </Reveal>
            </li>
            <li>
              <Reveal>
                <div className="my-2 inline-flex items-start">
                  <FaTrophy
                    aria-hidden="true"
                    className="text-gold mr-2 mt-1"
                  ></FaTrophy>
                  2 Scholastic State Gold Keys for Excellence in the Visual Arts
                </div>
              </Reveal>
            </li>
            <li>
              <Reveal>
                <div className="my-2 inline-flex items-start">
                  <FaTrophy
                    aria-hidden="true"
                    className="text-gold mr-2 mt-1"
                  ></FaTrophy>
                  2 Scholastic State Silver Keys for Excellence in the Visual
                  Arts
                </div>
              </Reveal>
            </li>
            <li>
              <Reveal>
                <div className="my-2 inline-flex items-start">
                  <FaTrophy
                    aria-hidden="true"
                    className="text-gold mr-2 mt-1"
                  ></FaTrophy>
                  1 Scolastic National Gold Medal for Excellence in the Visual
                  Arts
                </div>
              </Reveal>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
