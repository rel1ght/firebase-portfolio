import React from "react"
import AwesomeSlider from "react-awesome-slider"
import "react-awesome-slider/dist/styles.css"
import { FaExternalLinkAlt } from "react-icons/fa"

function msgContent() {
  return (
    <>
      <div className="flex flex-col items-center">
        <div className="flex w-full flex-col items-center">
          <h2 className="text-text mb-1 mx-auto w-full max-w-4xl px-4 text-center">
            Mountain Sky Goldens
          </h2>
          <div className="mb-4 w-full max-w-4xl px-4 text-center">
            <h6 className="text-success uppercase">
              A custom-built website for the cutest puppies around
            </h6>
          </div>
        </div>
        <div className="flex w-full flex-wrap">
          <div className="my-2 w-full">
            <h4 className="text-accent text-center">
              See the finished site at{" "}
              <a href="https://mountainskygoldens.com">
                mountainskygoldens.com <FaExternalLinkAlt className="pl-1" />
              </a>
            </h4>
          </div>
          <div className="[&_.awssld__content>img]:object-contain [&_.awssld__content]:bg-transparent mx-auto mb-2 w-full max-w-4xl px-4">
            <AwesomeSlider className="mb-5">
              <div data-src="/img/msghomepage.jpg" />
              <div data-src="/img/msg-gallery.gif" />
              <div data-src="/img/msg-quotes.jpg" />
              <div data-src="/img/msginstagram.jpg" />
              <div data-src="/img/msgadopt.jpg" />
              <div data-src="/img/msgpayment.jpg" />
              <div data-src="/img/msgcolorlogo.jpg" />
            </AwesomeSlider>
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
                />
              </div>
              <div className="mb-2 w-full md:w-1/2 lg:w-2/3">
                <p className="text-lg text-text text-center">Website</p>
                <img
                  className="-mt-2 max-h-full w-auto max-w-full rounded"
                  src="/img/msg-contentful-website-site.png"
                  alt=""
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
