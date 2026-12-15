import React from "react"
import SectionHeading from "./sectionHeading"
import Reveal from "./reveal"

export default function Interests() {
  return (
    <>
      <section id="interests" className="section-shell flex items-center">
        <div className="w-full">
          <SectionHeading eyebrow="Beyond work" title="Interests" />
          <Reveal>
            <ArtInterest />
          </Reveal>
          <br />
          <Reveal>
            <GenArtInterest />
          </Reveal>
        </div>
      </section>
    </>
  )
}

function ArtInterest() {
  return (
    <>
      <img
        src="img/9.JPG"
        className="mx-auto mb-4 block w-3/4 max-w-full rounded"
        alt="Drawing of a woman in profile whose hair flows into a blue and green watercolor landscape with trees and birds"
        loading="lazy"
      />
      <p>
        I love creating. Drawing, painting, sculpting, building, coding. All are
        means to satisfy my unending urge to make something. I always carry a
        sketchpad with me that houses ideas and doodles side-by-side. At home I
        have a treasure trove of crafting supplies built up over years of
        projects. I rummage through it at least once a week to find the perfect
        medium for my latest idea. I've melted gold, chiseled concrete, carved
        wood, soldered wires, and I'm always looking for a new tool or technique
        to add to my kit.
      </p>
    </>
  )
}

function GenArtInterest() {
  return (
    <>
      <img
        src="img/pearlearring.jpg"
        className="mx-auto mb-4 block w-3/4 max-w-full rounded"
        alt="Generative pixel-art recreation of Girl with a Pearl Earring made of multicolored squares on a black background"
        loading="lazy"
      />
      <p className="mb-0">
        My latest obsession is generative art. When I first started programming,
        I thought that art and code were polar ends of a spectrum. Rational
        versus irrational. Logic against emotion. But, the more I program, the
        more I come to appreciate that programming is just another form of
        expression. It’s poetry in a sense that’s more abstract yet more
        concrete at the same time. Generative art is the process of creating art
        from code, and that’s art in and of itself. My senior capstone is
        focused on exploring the relationship between the process and the
        product, and you can read more about it in the project section!
      </p>
    </>
  )
}

function TechInterest() {
  return (
    <>
      <img
        src="img/raspberrypi.jpg"
        className="mx-auto mb-4 block w-3/4 max-w-full rounded"
        alt="Raspberry Pi board"
        loading="lazy"
      />
      <p>
        At night, my apartment is lit by blinking lights. I keep adding to them.
        First, it was the raspberry pi I used as an emulator. Then, it was a
        laptop with a missing screen that I turned into a web server. After that
        came storage servers, homemade monitors, batteries, antennas,
        motherboards, and soldering irons. I’ve developed an addiction to things
        that beep. Next on my list are some electric motors to repair my micro
        quadcopter. I keep crashing it.
      </p>
    </>
  )
}

function OutdoorsInterest() {
  return (
    <>
      <br />
      <img
        src="img/Mountainlake.jpg"
        className="mx-auto mb-4 block w-3/4 max-w-full rounded"
        alt="Mountain lake"
        loading="lazy"
      />
      <p>
        I love the outdoors. I’m an eagle scout, and any weekend camping is a
        weekend well spent. That being said, I think at this point I’d rather
        sleep in the rain than put away another wet tent. This past summer I
        went on a 14 mile hike up to a mountain lake. The view was beautiful,
        but honestly it wasn’t as beautiful as the sight of my car at the end of
        the trail. My favorite form of exercise is mountain biking, but only the
        downhill parts. The uphill parts are my least favorite form of exercise.
      </p>
    </>
  )
}
