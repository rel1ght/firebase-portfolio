// Single source for career proof metrics, so the Experience bullets and
// the proof strip render the same numbers and cannot drift apart.
export const DESIGN_SYSTEM_COMPONENT_COUNT = "100+"
export const ENTERPRISE_WEB_APP_COUNT = "6"
export const DESIGN_SYSTEM_ENGINEER_COUNT = "90+"
export const DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION = "40%"
export const FRONTEND_BUNDLE_SIZE_REDUCTION = "85%"
export const BUILD_PIPELINE_SPEEDUP = "15×"
export const BILLING_TOOLS_MONTHLY_USER_COUNT = "600+"

export interface ProofStat {
  id: string
  value: string
  label: string
}

export const PROOF_STATS: ProofStat[] = [
  {
    id: "design-system-components",
    value: DESIGN_SYSTEM_COMPONENT_COUNT,
    label: "components in the cross-framework design system",
  },
  {
    id: "enterprise-web-apps",
    value: ENTERPRISE_WEB_APP_COUNT,
    label: "enterprise web apps",
  },
  {
    id: "design-to-development-turnaround",
    value: `-${DESIGN_TO_DEVELOPMENT_TURNAROUND_REDUCTION}`,
    label: "design-to-development turnaround",
  },
  {
    id: "frontend-bundle-size",
    value: `-${FRONTEND_BUNDLE_SIZE_REDUCTION}`,
    label: "frontend bundle size",
  },
  {
    id: "build-pipeline-speed",
    value: BUILD_PIPELINE_SPEEDUP,
    label: "build pipeline speed",
  },
  {
    id: "billing-tool-users",
    value: BILLING_TOOLS_MONTHLY_USER_COUNT,
    label: "monthly users of billing tools",
  },
]
