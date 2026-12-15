import React from "react"
import ImageCarousel from "../../imageCarousel"
import { FaExternalLinkAlt } from "react-icons/fa"

function msgContent() {
  return (
    <>
      <div className="flex flex-col items-center">
        <div className="flex w-full flex-col items-center">
          <p className="text-text mb-1 mx-auto w-full max-w-4xl px-4 text-center font-display text-[3.5rem] font-bold">
            Mountain Sky Goldens
          </p>
          <div className="mb-4 w-full max-w-4xl px-4 text-center">
            <p className="font-display font-bold text-success uppercase">
              A custom-built website for the cutest puppies around
            </p>
          </div>
        </div>
        <div className="flex w-full flex-wrap">
          <div className="my-2 w-full">
            <h2 className="text-accent-hover text-center text-base">
              See the finished site at{" "}
              <a href="https://mountainskygoldens.com">
                mountainskygoldens.com <FaExternalLinkAlt aria-hidden="true" className="pl-1" />
              </a>
            </h2>
          </div>
          <div className="mx-auto mb-2 w-full max-w-4xl px-4">
            <ImageCarousel
              label="Mountain Sky Goldens screenshots"
              className="mb-5"
              images={[
                "/img/msghomepage.jpg",
                "/img/msg-gallery.gif",
                "/img/msg-quotes.jpg",
                "/img/msginstagram.jpg",
                "/img/msgadopt.jpg",
                "/img/msgpayment.jpg",
                "/img/msgcolorlogo.jpg",
              ]}
            />
          </div>
        </div>
        <div className="mx-auto mt-2 max-w-7xl px-4">
          <div className="flex w-full flex-wrap">
            <div className="w-full">
              <p>
                In 2020 I created a website for a hobby breeder located in
                southern Idaho. I was hired to build and maintain the site, logo
                / branding, ad campaign, and CMS integration.
              </p>
              <p className="mt-2">
                I worked with the client to figure out what their needs were. It
                was important that they had the ability to update the site as
                new litters arrived, so a user-friendly way to do so was a must.
              </p>
            </div>
          </div>
          <div className="mt-2 flex w-full flex-wrap">
            <div className="w-full">
              <p>
                To do so, I used Gatsby JS for the frontend, Contentful CMS for
                the database, and GraphQL to connect the two. Through Contentful
                I set up a relational database to make things easy to display,
                and easy to add to by the owners. It was important to make
                updating the site not feel scary or overwhelming, so I created
                custom forms for editing everything from puppies to pages, that
                included constraints and descriptions for every field. With that
                and a modular drag-and-drop interface, plus a way to preview
                changes before making them public, the site owner was confident
                enough to make changes whenever they wanted.
              </p>
            </div>
            <div className="flex w-full flex-wrap justify-around">
              <div className="mb-3 w-full md:w-1/2 lg:w-1/3">
                <p className="text-lg text-text text-center">Contentful</p>
                <img
                  className="-mt-2 max-h-full w-auto max-w-full rounded"
                  src="/img/msg-contentful-website-contentful.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="mb-2 w-full md:w-1/2 lg:w-2/3">
                <p className="text-lg text-text text-center">Website</p>
                <img
                  className="-mt-2 max-h-full w-auto max-w-full rounded"
                  src="/img/msg-contentful-website-site.png"
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div className="mt-2 flex w-full flex-wrap">
            <div className="w-full">
              <p>
                The owners have since successfully sold multiple litters, and
                are incredibly happy with their website. They also mentioned
                that they've gotten compliments on how nice the site looks and
                feels, which is great to hear!
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
export default msgContent
