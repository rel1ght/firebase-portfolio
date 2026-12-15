import React, { useState, useMemo } from "react"
import { Tooltip } from "react-tooltip"
import { FaQuestionCircle } from "react-icons/fa"
import { skillDict, tags, categories, tagColors } from "../config/skillsList"
import ClickAwayListener from "react-click-away-listener"
import { motion, AnimatePresence } from "framer-motion"
import SectionHeading from "./sectionHeading"

// Dark canvas text keeps lifted success/info pill backgrounds legible;
// the accent hue is dark enough to keep white text instead.
const FILTER_BTN_ON = {
  info: "border border-info bg-info text-canvas",
  success: "border border-success bg-success text-canvas",
  warning: "border border-accent bg-accent text-white",
  light: "border border-text-muted bg-text-muted text-canvas",
}
const FILTER_BTN_OFF = {
  info: "border border-info bg-transparent text-info",
  success: "border border-success bg-transparent text-success",
  warning: "border border-accent bg-transparent text-accent",
  light: "border border-text-muted bg-transparent text-text-muted",
}

const TAG_BG_CLASS = {
  info: "bg-info",
  success: "bg-success",
  warning: "bg-accent",
  light: "bg-text-muted",
}

const TAG_TEXT_CLASS = {
  info: "text-canvas",
  success: "text-canvas",
  warning: "text-white",
  light: "text-canvas",
}

// Inline style because react-tooltip owns the element the styles land on.
const TOOLTIP_STYLE = {
  backgroundColor: "var(--surface)",
  fontSize: "0.7rem",
  maxWidth: "20rem",
  lineHeight: "1rem",
  filter: "drop-shadow(0px 0.2rem 0.8rem rgba(0,0,0,0.4))",
}

const STRIPED_CLASS_NAME =
  "before:pointer-events-none before:absolute before:inset-[2px] before:rounded-full before:bg-[repeating-linear-gradient(135deg,rgba(0,0,0,0.3)_0_4px,transparent_4px_6px)] before:content-['']"
const HOVER_SHADOW_CLASS_NAME =
  "transition hover:-translate-y-0.5 hover:[box-shadow:0_0.2rem_0.8rem_rgba(0,0,0,0.4),inset_0.5rem_0.5rem_0.8rem_-0.4rem_rgba(255,239,169,0.2)] active:translate-y-0.5"

export default function Skills() {
  const [enabledCategories, setEnabledCategories] = useState(
    Object.keys(categories).reduce((prevObj, categoryKey) => {
      return {
        ...prevObj,
        [categoryKey]:
          categories[categoryKey] === categories.personal ? false : true,
      }
    }, {})
  )

  const [enabledTags, setEnabledTags] = useState(
    Object.keys(tags).reduce((prevObj, tagKey) => {
      return {
        ...prevObj,
        [tagKey]: tags[tagKey] === tags.aquainted ? false : true,
      }
    }, {})
  )

  const filteredEnabledCategoryKeys = Object.keys(enabledCategories).filter(
    (enabledCategoryKey) => enabledCategories[enabledCategoryKey]
  )

  return (
    <>
      <section id="skills" className="section-shell flex">
        <div className="w-full">
          <SectionHeading eyebrow="Capabilities" title="Skills" />
          <FilterBar
            enabledTags={enabledTags}
            setEnabledTags={setEnabledTags}
            enabledCategories={enabledCategories}
            setEnabledCategories={setEnabledCategories}
          />
          <AnimatePresence>
            {filteredEnabledCategoryKeys.map((enabledCategoryKey) => (
              <motion.div
                key={`${enabledCategoryKey}_motion_height`}
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0, transition: { delay: 0.2 } }}
              >
                <motion.div
                  key={`${enabledCategoryKey}_motion_opacity`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.2 } }}
                  exit={{ opacity: 0 }}
                >
                  <CategorySection
                    category={enabledCategoryKey}
                    key={enabledCategoryKey}
                    enabledTags={enabledTags}
                  />
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}

function FilterBar({
  enabledTags,
  setEnabledTags,
  enabledCategories,
  setEnabledCategories,
}) {
  return (
    <div className="w-full">
      <div className="flex flex-wrap">
        <div className="w-full pt-1 lg:w-auto">
          <h5>Categories</h5>
          <div className="-ml-1">
            {Object.keys(enabledCategories).map((categoryKey) => {
              return (
                <FilterButton
                  key={categoryKey}
                  text={categories[categoryKey]}
                  itemKey={categoryKey}
                  items={enabledCategories}
                  setItem={setEnabledCategories}
                />
              )
            })}
          </div>
        </div>
        <div className="w-full pt-1 lg:w-auto">
          <h5>Type</h5>
          <div className="-ml-1">
            {Object.keys(enabledTags).map((tagKey) => {
              return (
                <FilterButton
                  color={tagColors[tagKey]}
                  key={tagKey}
                  text={tags[tagKey]}
                  itemKey={tagKey}
                  items={enabledTags}
                  setItem={setEnabledTags}
                  striped={tagKey === tags.aquainted}
                />
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterButton({ itemKey, setItem, text, items, color = "light" }) {
  // aquainted button has special styling and a tooltip
  const isAquaintedButton = itemKey === tags.aquainted
  function handleClick() {
    setItem({ ...items, [itemKey]: !items[itemKey] })
  }
  const variantClass = items[itemKey]
    ? FILTER_BTN_ON[color]
    : FILTER_BTN_OFF[color]
  return (
    <button
      type="button"
      onClick={handleClick}
      className={`relative mb-2 ml-0 mr-2 rounded-full px-2 py-2 text-xs uppercase ${HOVER_SHADOW_CLASS_NAME} ${variantClass} ${
        isAquaintedButton ? STRIPED_CLASS_NAME : ""
      }`}
    >
      <div className="relative flex items-center">
        <span
          style={
            isAquaintedButton ? { textShadow: "1px 1px 2px black" } : undefined
          }
        >
          {text}
        </span>
        {isAquaintedButton && (
          <div className="hidden lg:inline-block">
            <Tooltip
              positionStrategy="fixed"
              anchorSelect="#aquaintedTooltip"
              place="right"
              offset={30}
              style={TOOLTIP_STYLE}
            >
              Skills I'm familiar with but haven't used as much or as recently
            </Tooltip>
            <div
              className="relative mr-4 inline-block cursor-pointer"
              id="aquaintedTooltip"
            >
              <FaQuestionCircle className="absolute -top-[10px] right-[calc(-1rem-10px)] h-full box-content border-[10px] border-transparent" />
            </div>
          </div>
        )}
      </div>
    </button>
  )
}

function CategorySection({ category, enabledTags }) {
  const filteredTags = useMemo(
    () => Object.keys(enabledTags).filter((tagKey) => enabledTags[tagKey]),
    [enabledTags]
  )
  const filteredCategorySkillKeys = useMemo(() => {
    const filtereSortedTest = Object.keys(skillDict)
      .filter(
        (skillKey) =>
          skillDict[skillKey].category === category &&
          // only include skills that have every matching enabled tag.
          // e.g. if a skill has the tool and aquainted tags, and the enabled tags are knowledge and tool,
          // don't show it, but do show a skill that only has the knowledge tag,
          // only has the tool tag, or has both the knowledge and tool tags
          !skillDict[skillKey].tags.filter(
            (tagName) => !filteredTags.includes(tagName)
          ).length
      )
      .sort((skillKey1, skillKey2) => {
        if (
          skillDict[skillKey1].title.toLowerCase() <
          skillDict[skillKey2].title.toLowerCase()
        ) {
          return -1
        }
        if (
          skillDict[skillKey1].title.toLowerCase() >
          skillDict[skillKey2].title.toLowerCase()
        ) {
          return 1
        } else {
          return 0
        }
      })
    return filtereSortedTest
  }, [category, filteredTags])

  return (
    <div className="w-full pt-5">
      <h3 className="uppercase">{category}</h3>
      <div className="-ml-2 flex flex-wrap">
        <AnimatePresence initial={false}>
          {filteredCategorySkillKeys.map((skillKey, index) => {
            return (
              <motion.div
                key={`${skillKey}_motion_width`}
                initial={{ width: 0 }}
                animate={{ width: "auto" }}
                exit={{ width: 0 }}
                transition={{
                  // length - index = reverse position
                  // * stagger effect = cumulative delay
                  delay: (filteredCategorySkillKeys.length - index) * 0.05,
                }}
              >
                <div
                  style={{
                    textOverflow: "",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    wordWrap: "break-word",
                  }}
                >
                  <Skill key={skillKey} skillKey={skillKey} />
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Skill({ skillKey }) {
  const skill = skillDict[skillKey]
  const firstTag = skill.tags[0]
  const bgColor = TAG_BG_CLASS[tagColors[firstTag]]
  const textColor = TAG_TEXT_CLASS[tagColors[firstTag]]
  const striped = skill.tags.includes(tags.aquainted)
  const [tooltipIsOpen, setTooltipIsOpen] = useState(false)
  const [isClickFocused, setIsClickFocused] = useState(false)
  function handleHoverIn() {
    if (!tooltipIsOpen) {
      setTooltipIsOpen(true)
    }
  }
  function handleHoverOut() {
    if (tooltipIsOpen && !isClickFocused) {
      setTooltipIsOpen(false)
    }
  }
  function handleClickOpen() {
    if (!isClickFocused) {
      setIsClickFocused(true)
    }
    if (!tooltipIsOpen) {
      setTooltipIsOpen(true)
    }
  }
  function handleClose() {
    if (isClickFocused) {
      setIsClickFocused(false)
    }
    if (tooltipIsOpen) {
      setTooltipIsOpen(false)
    }
  }
  return (
    <>
      <Tooltip
        positionStrategy="fixed"
        anchorSelect={`#${skillKey}`}
        isOpen={tooltipIsOpen}
        style={TOOLTIP_STYLE}
      >
        {skill.description}
      </Tooltip>
      <ClickAwayListener onClickAway={handleClose}>
        <div
          onClick={handleClickOpen}
          onMouseEnter={handleHoverIn}
          onMouseLeave={handleHoverOut}
          id={skillKey}
          className={`relative mb-4 mr-2 cursor-default rounded-full ${HOVER_SHADOW_CLASS_NAME} ${bgColor} ${
            striped ? STRIPED_CLASS_NAME : ""
          }`}
        >
          <div className="relative inline-flex flex-col">
            <div
              className={`flex items-center rounded-full px-3 py-1 ${textColor}`}
            >
              <div className="mr-2 inline-block pb-1">{skill.icon}</div>
              {skill.title}
            </div>
          </div>
        </div>
      </ClickAwayListener>
    </>
  )
}
