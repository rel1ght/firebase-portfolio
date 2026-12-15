import React, { useState } from "react"
import WorkRow from "./workRow"
export default function Projects() {
  return (
    <section className="resume-section flex p-3 p-lg-5">
      <div className="w-full" id="projects">
        <h2 className="mb-0 mb-lg-5 text-primary">Projects</h2>
        <h5 className="mb-5 green lg:hidden">Tap a thumbnail to learn more!</h5>
        <div className="workContainer">
          <WorkRow />
        </div>
      </div>
    </section>
  )
}
