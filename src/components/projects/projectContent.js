import LeadsContent from "./content/leadsContent"
import SakiContent from "./content/sakiContent"
import DeepictContent from "./content/deepictContent"
import MsgContent from "./content/msgContent"
import FenceContent from "./content/fenceContent"
import YourOmahaContent from "./content/yourOmahaContent"

// Maps each project slug (see src/config/projects.js) to its existing
// case-study body component. Kept apart from the metadata model because
// gatsby-node.js loads that model in Node, where importing these JSX/CSS
// components would fail.
export const PROJECT_CONTENT_BY_SLUG = {
  leads: LeadsContent,
  "saki-dashboard": SakiContent,
  deepict: DeepictContent,
  "mountain-sky-goldens": MsgContent,
  fence: FenceContent,
  "your-omaha": YourOmahaContent,
}
