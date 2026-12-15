import {
  useState,
  useMemo,
  useRef,
  type CSSProperties,
  type Dispatch,
  type KeyboardEvent as ReactKeyboardEvent,
  type SetStateAction,
  type SyntheticEvent,
} from "react"
import { Tooltip } from "react-tooltip"
import { FaQuestionCircle } from "react-icons/fa"
import {
  skillDict,
  tags,
  categories,
  tagColors,
  type CategoryKey,
  type Skill,
  type SkillCategory,
  type TagColor,
  type TagKey,
} from "../config/skillsList"
import ClickAwayListener from "react-click-away-listener"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import SectionHeading from "./sectionHeading"

// Dark canvas text keeps lifted success/info pill backgrounds legible;
// the accent hue is dark enough to keep white text instead.
const FILTER_BTN_ON: Record<TagColor, string> = {
  info: "border border-info bg-info text-canvas",
  success: "border border-success bg-success text-canvas",
  // accent-strong is the filled role behind white text; plain accent
  // behind white only reaches 4.39:1 (see tailwind.css token note).
  warning: "border border-accent-strong bg-accent-strong text-white",
  light: "border border-text-muted bg-text-muted text-canvas",
}
const FILTER_BTN_OFF: Record<TagColor, string> = {
  info: "border border-info bg-transparent text-info",
  success: "border border-success bg-transparent text-success",
  warning: "border border-accent bg-transparent text-accent-hover",
  light: "border border-text-muted bg-transparent text-text-muted",
}

const TAG_BG_CLASS: Record<TagColor, string> = {
  info: "bg-info",
  success: "bg-success",
  warning: "bg-accent-strong",
  light: "bg-text-muted",
}

const TAG_TEXT_CLASS: Record<TagColor, string> = {
  info: "text-canvas",
  success: "text-canvas",
  warning: "text-white",
  light: "text-canvas",
}

// Inline style because react-tooltip owns the element the styles land on.
const TOOLTIP_STYLE: CSSProperties = {
  backgroundColor: "var(--surface)",
  color: "var(--text)",
  fontSize: "0.7rem",
  maxWidth: "20rem",
  lineHeight: "1rem",
  filter: "drop-shadow(0px 0.2rem 0.8rem rgba(0,0,0,0.4))",
}

const STRIPED_CLASS_NAME =
  "before:pointer-events-none before:absolute before:inset-[2px] before:rounded-full before:bg-[repeating-linear-gradient(135deg,rgba(0,0,0,0.3)_0_4px,transparent_4px_6px)] before:content-['']"
const HOVER_SHADOW_CLASS_NAME =
  "transition hover:-translate-y-0.5 hover:[box-shadow:0_0.2rem_0.8rem_rgba(0,0,0,0.4),inset_0.5rem_0.5rem_0.8rem_-0.4rem_rgba(255,239,169,0.2)] active:translate-y-0.5"

// The empty-state reset reuses these so recovering from no matches returns
// to the exact first-render view instead of a second, hand-kept default set.
function getInitialEnabledCategories(): Record<CategoryKey, boolean> {
  const enabledCategories = {} as Record<CategoryKey, boolean>
  for (const categoryKey of Object.keys(categories) as CategoryKey[]) {
    enabledCategories[categoryKey] =
      categories[categoryKey] !== categories.personal
  }
  return enabledCategories
}

function getInitialEnabledTags(): Record<TagKey, boolean> {
  const enabledTags = {} as Record<TagKey, boolean>
  for (const tagKey of Object.keys(tags) as TagKey[]) {
    enabledTags[tagKey] = tags[tagKey] !== tags.aquainted
  }
  return enabledTags
}

function getFilteredTagKeys(enabledTags: Record<TagKey, boolean>): TagKey[] {
  return (Object.keys(enabledTags) as TagKey[]).filter(
    (tagKey) => enabledTags[tagKey]
  )
}

// Search covers every user-facing label on a skill, so a word only present
// in a description or a tag still finds it; the query arrives normalized
// (trimmed, lowercased) so callers normalize once per keystroke.
function skillMatchesSearchQuery(
  skill: Skill,
  normalizedQuery: string
): boolean {
  if (!normalizedQuery) {
    return true
  }
  const tagLabels = skill.tags.map((tagKey) => tags[tagKey])
  const searchableText = [
    skill.title,
    skill.description || "",
    skill.category,
    ...tagLabels,
  ]
    .join(" ")
    .toLowerCase()
  return searchableText.includes(normalizedQuery)
}

// One predicate shared by the section rendering and the result count so the
// count can never drift from what is actually on screen.
function getSkillKeysForCategory(
  category: SkillCategory,
  filteredTagKeys: readonly TagKey[],
  normalizedQuery: string
): string[] {
  return Object.entries(skillDict)
    .filter(
      ([, skill]) =>
        skill.category === category &&
        // only include skills that have every matching enabled tag.
        // e.g. if a skill has the tool and aquainted tags, and the enabled tags are knowledge and tool,
        // don't show it, but do show a skill that only has the knowledge tag,
        // only has the tool tag, or has both the knowledge and tool tags
        !skill.tags.filter((tagName) => !filteredTagKeys.includes(tagName))
          .length &&
        skillMatchesSearchQuery(skill, normalizedQuery)
    )
    .sort(([, firstSkill], [, secondSkill]) => {
      if (firstSkill.title.toLowerCase() < secondSkill.title.toLowerCase()) {
        return -1
      }
      if (firstSkill.title.toLowerCase() > secondSkill.title.toLowerCase()) {
        return 1
      } else {
        return 0
      }
    })
    .map(([skillKey]) => skillKey)
}

export default function Skills() {
  const shouldReduceMotion = useReducedMotion()
  const [enabledCategories, setEnabledCategories] = useState<
    Record<CategoryKey, boolean>
  >(getInitialEnabledCategories)

  const [enabledTags, setEnabledTags] = useState<Record<TagKey, boolean>>(
    getInitialEnabledTags
  )

  const [searchQuery, setSearchQuery] = useState("")

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredTagKeys = useMemo(
    () => getFilteredTagKeys(enabledTags),
    [enabledTags]
  )

  // Counts come from the same predicate CategorySection renders with, so a
  // category whose matches drop to zero can leave the tree entirely (heading
  // included) through the AnimatePresence exit below instead of lingering
  // as an empty heading while other categories still have matches.
  const visibleSkillCountsByCategory = useMemo(() => {
    const countsByCategory = {} as Record<CategoryKey, number>
    for (const categoryKey of Object.keys(enabledCategories) as CategoryKey[]) {
      if (enabledCategories[categoryKey]) {
        countsByCategory[categoryKey] = getSkillKeysForCategory(
          categoryKey,
          filteredTagKeys,
          normalizedQuery
        ).length
      }
    }
    return countsByCategory
  }, [enabledCategories, filteredTagKeys, normalizedQuery])

  const visibleCategoryKeys = (
    Object.keys(visibleSkillCountsByCategory) as CategoryKey[]
  ).filter((categoryKey) => visibleSkillCountsByCategory[categoryKey] > 0)

  const visibleSkillCount = Object.values(visibleSkillCountsByCategory).reduce(
    (totalCount, categoryCount) => totalCount + categoryCount,
    0
  )

  function handleClearSearchAndFilters() {
    setSearchQuery("")
    setEnabledCategories(getInitialEnabledCategories())
    setEnabledTags(getInitialEnabledTags())
  }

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
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            visibleSkillCount={visibleSkillCount}
          />
          {visibleSkillCount === 0 ? (
            <div className="pt-5">
              <p className="text-text-muted">
                No skills match your search and filters.
              </p>
              <button
                type="button"
                onClick={handleClearSearchAndFilters}
                className={`relative mt-3 rounded-full border border-info bg-transparent px-3 py-1 text-xs uppercase text-info ${HOVER_SHADOW_CLASS_NAME}`}
              >
                Clear search &amp; filters
              </button>
            </div>
          ) : shouldReduceMotion ? (
            // Height/opacity travel is motion too, so reduced-motion
            // users get the same sections with no animation wrapper.
            visibleCategoryKeys.map((visibleCategoryKey) => (
              <CategorySection
                category={visibleCategoryKey}
                key={visibleCategoryKey}
                enabledTags={enabledTags}
                normalizedQuery={normalizedQuery}
                shouldReduceMotion
              />
            ))
          ) : (
            <AnimatePresence>
              {visibleCategoryKeys.map((visibleCategoryKey) => (
                <motion.div
                  key={`${visibleCategoryKey}_motion_height`}
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0, transition: { delay: 0.2 } }}
                >
                  <motion.div
                    key={`${visibleCategoryKey}_motion_opacity`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { delay: 0.2 } }}
                    exit={{ opacity: 0 }}
                  >
                    <CategorySection
                      category={visibleCategoryKey}
                      key={visibleCategoryKey}
                      enabledTags={enabledTags}
                      normalizedQuery={normalizedQuery}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </section>
    </>
  )
}

interface FilterBarProps {
  enabledTags: Record<TagKey, boolean>
  setEnabledTags: Dispatch<SetStateAction<Record<TagKey, boolean>>>
  enabledCategories: Record<CategoryKey, boolean>
  setEnabledCategories: Dispatch<SetStateAction<Record<CategoryKey, boolean>>>
  searchQuery: string
  setSearchQuery: Dispatch<SetStateAction<string>>
  visibleSkillCount: number
}

function FilterBar({
  enabledTags,
  setEnabledTags,
  enabledCategories,
  setEnabledCategories,
  searchQuery,
  setSearchQuery,
  visibleSkillCount,
}: FilterBarProps) {
  function handleSearchKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    // Escape is the expected way out of a text filter; clearing here keeps
    // focus in the field instead of also triggering any page-level handler.
    if (event.key === "Escape") {
      setSearchQuery("")
    }
  }

  return (
    <div className="w-full">
      <div className="flex flex-wrap">
        <div className="w-full pt-1 lg:w-auto">
          {/* p, not a heading: these label filter groups, and heading
              order already runs h2 (Skills) straight to h3 categories. */}
          <p className="font-display font-bold text-heading">Search</p>
          <div className="relative w-60 max-w-full">
            <label htmlFor="skill-search" className="sr-only">
              Search skills
            </label>
            {/* The native search cancel button would duplicate our own ×. */}
            <input
              id="skill-search"
              type="search"
              placeholder="Search skills…"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              className="w-full rounded-full border border-text/10 bg-surface py-2 pl-3 pr-8 text-sm text-text placeholder:text-text-muted [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-1 text-text-muted hover:text-text"
              >
                ×
              </button>
            ) : null}
          </div>
          <p aria-live="polite" className="pt-1 text-xs text-text-muted">
            {`${visibleSkillCount} ${
              visibleSkillCount === 1 ? "skill" : "skills"
            }`}
          </p>
        </div>
        <div className="w-full pt-1 lg:w-auto">
          <p className="font-display font-bold text-heading">Categories</p>
          <div className="-ml-1">
            {(Object.keys(enabledCategories) as CategoryKey[]).map(
              (categoryKey) => {
                return (
                  <FilterButton
                    key={categoryKey}
                    text={categories[categoryKey]}
                    itemKey={categoryKey}
                    items={enabledCategories}
                    setItem={setEnabledCategories}
                  />
                )
              }
            )}
          </div>
        </div>
        <div className="w-full pt-1 lg:w-auto">
          <p className="font-display font-bold text-heading">Type</p>
          <div className="-ml-1">
            {(Object.keys(enabledTags) as TagKey[]).map((tagKey) => {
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

interface FilterButtonProps<K extends string> {
  itemKey: K
  items: Record<K, boolean>
  setItem: Dispatch<SetStateAction<Record<K, boolean>>>
  text: string
  color?: TagColor
  // The aquainted filter carries the striped treatment and tooltip.
  striped?: boolean
}

function FilterButton<K extends string>({
  itemKey,
  setItem,
  text,
  items,
  color = "light",
  striped = false,
}: FilterButtonProps<K>) {
  function handleClick() {
    setItem((previousItems) => ({
      ...previousItems,
      [itemKey]: !previousItems[itemKey],
    }))
  }
  const variantClass = items[itemKey]
    ? FILTER_BTN_ON[color]
    : FILTER_BTN_OFF[color]
  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={items[itemKey]}
      aria-describedby={striped ? "aquainted-filter-description" : undefined}
      className={`relative mb-2 ml-0 mr-2 rounded-full px-2 py-2 text-xs uppercase ${HOVER_SHADOW_CLASS_NAME} ${variantClass} ${
        striped ? STRIPED_CLASS_NAME : ""
      }`}
    >
      <div className="relative flex items-center">
        <span style={striped ? { textShadow: "1px 1px 2px black" } : undefined}>
          {text}
        </span>
        {striped && (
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
            {/* The hover tooltip never reaches keyboard users, so the
                same explanation rides along as the button description. */}
            <span id="aquainted-filter-description" className="sr-only">
              Skills I'm familiar with but haven't used as much or as recently
            </span>
            <div
              aria-hidden="true"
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

interface CategorySectionProps {
  category: SkillCategory
  enabledTags: Record<TagKey, boolean>
  normalizedQuery: string
  shouldReduceMotion?: boolean
}

function CategorySection({
  category,
  enabledTags,
  normalizedQuery,
  shouldReduceMotion = false,
}: CategorySectionProps) {
  const filteredTags = useMemo(
    () => getFilteredTagKeys(enabledTags),
    [enabledTags]
  )
  const filteredCategorySkillKeys = useMemo(
    () => getSkillKeysForCategory(category, filteredTags, normalizedQuery),
    [category, filteredTags, normalizedQuery]
  )

  if (shouldReduceMotion) {
    return (
      <div className="w-full pt-5">
        <h3 className="uppercase">{category}</h3>
        <div className="-ml-2 flex flex-wrap">
          {filteredCategorySkillKeys.map((skillKey) => {
            const skill = skillDict[skillKey]
            return skill ? (
              <SkillPill key={skillKey} skillKey={skillKey} skill={skill} />
            ) : null
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full pt-5">
      <h3 className="uppercase">{category}</h3>
      <div className="-ml-2 flex flex-wrap">
        <AnimatePresence initial={false}>
          {filteredCategorySkillKeys.map((skillKey, index) => {
            const skill = skillDict[skillKey]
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
                  {skill ? (
                    <SkillPill
                      key={skillKey}
                      skillKey={skillKey}
                      skill={skill}
                    />
                  ) : null}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

interface SkillPillProps {
  skillKey: string
  skill: Skill
}

function SkillPill({ skillKey, skill }: SkillPillProps) {
  const firstTag = skill.tags[0]
  const bgColor = TAG_BG_CLASS[tagColors[firstTag]]
  const textColor = TAG_TEXT_CLASS[tagColors[firstTag]]
  const striped = skill.tags.includes(tags.aquainted)
  const evidenceLinks = skill.evidence || []
  const hasEvidenceLinks = evidenceLinks.length > 0
  const [tooltipIsOpen, setTooltipIsOpen] = useState(false)
  const [isClickFocused, setIsClickFocused] = useState(false)
  const pillButtonRef = useRef<HTMLButtonElement>(null)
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
  // Escape is the keyboard way out of a pinned tooltip; the pill keeps
  // focus because it is the control the user pinned it from.
  function handlePillKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape" && isClickFocused) {
      handleClose()
      pillButtonRef.current?.focus()
    }
  }
  // The tooltip renders outside the pill, so the click-away listener would
  // otherwise close it on the way to a link click (focusin fires before
  // click). Stopping propagation leaves the default navigation untouched.
  function handleEvidenceLinkEvent(event: SyntheticEvent) {
    event.stopPropagation()
  }
  return (
    <>
      {/* clickable opts out of react-tooltip's pointer-events:none while
          shown; without it the evidence links inside cannot be clicked.
          Only skills with links need it, so text-only tooltips stay
          click-through as before. */}
      <Tooltip
        positionStrategy="fixed"
        anchorSelect={`#${skillKey}`}
        isOpen={tooltipIsOpen}
        clickable={hasEvidenceLinks}
        style={TOOLTIP_STYLE}
      >
        <div>
          {skill.description ? <p>{skill.description}</p> : null}
          {hasEvidenceLinks ? (
            <p>
              {"Used in: "}
              {evidenceLinks.map((evidenceLink, evidenceIndex) => (
                <span key={evidenceLink.href}>
                  {evidenceIndex > 0 ? ", " : null}
                  <a
                    href={evidenceLink.href}
                    className="text-info underline"
                    onClick={handleEvidenceLinkEvent}
                    onMouseDown={handleEvidenceLinkEvent}
                    onFocus={handleEvidenceLinkEvent}
                    onTouchEnd={handleEvidenceLinkEvent}
                  >
                    {evidenceLink.label}
                  </a>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </Tooltip>
      <ClickAwayListener onClickAway={handleClose}>
        {/* A real button so keyboard users get Enter/Space activation
            natively; aria-pressed reports the pinned (clicked) state,
            which is distinct from the hover-opened tooltip. */}
        <button
          ref={pillButtonRef}
          type="button"
          onClick={handleClickOpen}
          onMouseEnter={handleHoverIn}
          onMouseLeave={handleHoverOut}
          onKeyDown={handlePillKeyDown}
          aria-pressed={isClickFocused}
          id={skillKey}
          className={`relative mb-4 mr-2 cursor-default text-left rounded-full ${HOVER_SHADOW_CLASS_NAME} ${bgColor} ${
            striped ? STRIPED_CLASS_NAME : ""
          }`}
        >
          <div className="relative inline-flex flex-col">
            <div
              className={`flex items-center rounded-full px-3 py-1 ${textColor}`}
            >
              <div aria-hidden="true" className="mr-2 inline-block pb-1">
                {skill.icon}
              </div>
              {skill.title}
            </div>
          </div>
        </button>
      </ClickAwayListener>
    </>
  )
}
