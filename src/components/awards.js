import React from "react"
import { FaTrophy } from "react-icons/fa"
export default function Awards() {
  return (
    <>
      <section
        // id on wrapper section because awards is too short
        id="awards"
        className="resume-section flex items-center p-3 p-lg-5"
      >
        <div className="w-full">
          <h2 className="mb-5 text-primary">Awards &amp; Certifications</h2>
          <ul className="fa-ul mb-0 list-none pl-0">
            <li>
              <div className="my-2 inline-flex items-start">
                <FaTrophy className="text-yellow mr-2 mt-1"></FaTrophy>
                IRB Certification
              </div>
            </li>
            {/* <li>
              <div className="my-2 inline-flex items-start">
                <FaTrophy className="text-yellow mr-2 mt-1"></FaTrophy>
                Dean's List Fall 2014 - Fall 2016, Spring 2020
              </div>
            </li> */}
            <li>
              <div className="my-2 inline-flex items-start">
                <FaTrophy className="text-yellow mr-2 mt-1"></FaTrophy>
                Eagle Scout Award Recipient
              </div>
            </li>
            <li>
              <div className="my-2 inline-flex items-start">
                <FaTrophy className="text-yellow mr-2 mt-1"></FaTrophy>2
                Scholastic State Gold Keys for Excellence in the Visual Arts
              </div>
            </li>
            <li>
              <div className="my-2 inline-flex items-start">
                <FaTrophy className="text-yellow mr-2 mt-1"></FaTrophy>2
                Scholastic State Silver Keys for Excellence in the Visual Arts
              </div>
            </li>
            <li>
              <div className="my-2 inline-flex items-start">
                <FaTrophy className="text-yellow mr-2 mt-1"></FaTrophy>1
                Scolastic National Gold Medal for Excellence in the Visual Arts
              </div>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
