import React, { useState } from "react"
import WorkContext from "./context"
import Ripples from "react-ripples"
import { FaTimes } from "react-icons/fa"
import { IconContext } from "react-icons"
import { SlArrowUp } from "react-icons/sl"
import { Link as ScrollLink } from "react-scroll"

function WorkContent({ content }) {
  const { contextValues } = React.useContext(WorkContext)
  const setActiveThumbnail = contextValues.setActiveThumbnail
  const setContentExpanded = contextValues.setContentExpanded
  function closeClick(e) {
    setTimeout(() => {
      setActiveThumbnail("")
      setContentExpanded(false)
    }, 300)
  }
  return (
    <>
      <div
        className={`interiorExpandedContent mt-3 w-full p-1 pb-5 pb-lg-4 lg:p-4`}
      >
        <div className="negativeMargin flex w-full flex-wrap">
          <div className="ml-auto w-auto shrink-0">
            <Ripples className="rounded">
              <button
                onClick={(e) => {
                  closeClick(e)
                }}
                className="closeWorkContent inline-flex items-center justify-center rounded border border-secondary bg-transparent px-3 py-2 text-secondary hover:bg-secondary/10"
              >
                <IconContext.Provider
                  value={{ size: "1.5em", style: { verticalAlign: "middle" } }}
                >
                  <FaTimes></FaTimes>
                </IconContext.Provider>
              </button>
            </Ripples>
          </div>
        </div>
        {content}
        <div className="mt-2 flex w-full lg:hidden">
          <ScrollLink
            isDynamic
            currentClassName="is-current"
            className="blue-bg hoverShadow hoverLift m-3 ml-auto inline-block cursor-pointer rounded px-4 py-2 text-white"
            to={"projects"}
            spy={true}
            smooth="easeInOutQuint"
            offset={-100}
            duration={1500}
          >
            Back to Projects{" "}
            <div className="ml-1 inline">
              <SlArrowUp className="pb-1" />
            </div>
          </ScrollLink>
        </div>
      </div>
    </>
  )
}
export default WorkContent
