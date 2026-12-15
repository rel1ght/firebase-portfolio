import type { ComponentType } from "react"
import LeadsContent from "./content/leadsContent"
import SakiContent from "./content/sakiContent"
import DeepictContent from "./content/deepictContent"
import MsgContent from "./content/msgContent"
import FenceContent from "./content/fenceContent"
import YourOmahaContent from "./content/yourOmahaContent"

// Maps each project slug (see src/config/projects.ts) to its existing
// case-study body component. Kept apart from the metadata model because
// gatsby-node.ts loads that model outside the webpack bundle, where
// importing these JSX components would fail.
export const PROJECT_CONTENT_BY_SLUG: Record<string, ComponentType> = {
  leads: LeadsContent,
  "saki-dashboard": SakiContent,
  deepict: DeepictContent,
  "mountain-sky-goldens": MsgContent,
  fence: FenceContent,
  "your-omaha": YourOmahaContent,
}
