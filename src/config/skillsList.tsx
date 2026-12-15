import type { ReactNode } from "react"
import {
  MdAutoFixHigh,
  MdConstruction,
  MdGroups,
  MdWorkspaces,
} from "react-icons/md"
import {
  FaGitAlt,
  FaSketch,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaNodeJs,
  FaNpm,
  FaBootstrap,
  FaReact,
  FaInvision,
  FaMap,
  FaDraftingCompass,
  FaLightbulb,
  FaAws,
  FaSass,
  FaBuilding,
} from "react-icons/fa"

import { RxFrame } from "react-icons/rx"
import { GiRabbit, GiBrainstorm, GiResize } from "react-icons/gi"
import { GrGatsbyjs, GrGraphQl } from "react-icons/gr"
import { CgFigma, CgPerformance } from "react-icons/cg"
import { IoMdRocket } from "react-icons/io"
import {
  SiCypress,
  SiExpress,
  SiFirebase,
  SiIonic,
  SiJest,
  SiMui,
  SiNextdotjs,
  SiProtodotio,
  SiRedux,
  SiServerless,
  SiTypescript,
} from "react-icons/si"
import {
  TbBrandAdobeIndesign,
  TbBrandAdobePremiere,
  TbBrandAdobeXd,
} from "react-icons/tb"
import {
  AiFillApi,
  AiFillExperiment,
  AiFillGold,
  AiFillMessage,
} from "react-icons/ai"
import {
  DiPerl,
  DiPhotoshop,
  DiIllustrator,
  DiGoogleCloudPlatform,
  DiTravis,
  DiMongodb,
  DiScrum,
  DiJava,
  DiTerminal,
  DiPython,
  DiWordpress,
} from "react-icons/di"
import {
  BsDoorOpenFill,
  BsFillPatchQuestionFill,
  BsPersonLinesFill,
} from "react-icons/bs"
import { RiFlowChart, RiFontSize2, RiMindMap } from "react-icons/ri"

export const categories = {
  design: "design",
  development: "development",
  personal: "personal",
} as const

export type SkillCategory =
  (typeof categories)[keyof typeof categories]
export type CategoryKey = keyof typeof categories

export const tags = {
  tool: "tool",
  technique: "technique",
  knowledge: "knowledge",
  aquainted: "aquainted",
} as const

export type SkillTag = (typeof tags)[keyof typeof tags]
export type TagKey = keyof typeof tags
export type TagColor = "info" | "success" | "warning" | "light"

export interface SkillEvidenceLink {
  label: string
  href: string
}

export interface Skill {
  icon: ReactNode
  title: string
  description: string
  category: SkillCategory
  // Every skill carries at least one tag; the pill renders the first
  // tag's color, so the tuple keeps that lookup total.
  tags: readonly [SkillTag, ...SkillTag[]]
  evidence?: SkillEvidenceLink[]
}

export const tagColors: Record<TagKey, TagColor> = {
  [tags.tool]: "info",
  [tags.technique]: "success",
  [tags.knowledge]: "warning",
  [tags.aquainted]: "light",
}
export const skillDict: Record<string, Skill> = {
  agile: {
    icon: <GiRabbit />,
    title: "Agile",
    description: "",
    category: categories.development,
    tags: [tags.technique],
  },
  ci: {
    icon: <IoMdRocket />,
    title: "Continuous Integration / Deployment",
    description: "",
    category: categories.development,
    tags: [tags.technique],
  },
  css: {
    icon: <FaCss3Alt />,
    title: "CSS",
    description: "",
    category: categories.development,
    tags: [tags.tool],
  },
  designThinking: {
    icon: <GiBrainstorm />,
    title: "Design thinking",
    description: "",
    category: categories.design,
    tags: [tags.technique],
  },
  // evidence links are optional and only added where a project stack field
  // in src/config/projects.ts or case-study text verifies the usage, so each
  // href points at a real case study or section that proves the claim.
  figma: {
    icon: <CgFigma />,
    title: "Figma",
    description: "Figma-to-code token system and handoff workflows at biBerk.",
    category: categories.design,
    tags: [tags.tool],
    evidence: [{ label: "Experience", href: "/#experience" }],
  },
  gatsby: {
    icon: <GrGatsbyjs />,
    title: "Gatsby.js",
    description:
      "Frontend for Mountain Sky Goldens, with Contentful as the database.",
    category: categories.development,
    tags: [tags.tool],
    evidence: [
      {
        label: "Mountain Sky Goldens",
        href: "/projects/mountain-sky-goldens/",
      },
    ],
  },
  git: {
    icon: <FaGitAlt />,
    title: "Git / Github",
    description: "",
    category: categories.development,
    tags: [tags.tool],
  },
  graphQL: {
    icon: <GrGraphQl />,
    title: "GraphQL",
    description: "Connected the Mountain Sky Goldens frontend to Contentful.",
    category: categories.development,
    tags: [tags.tool],
    evidence: [
      {
        label: "Mountain Sky Goldens",
        href: "/projects/mountain-sky-goldens/",
      },
    ],
  },
  html: {
    icon: <FaHtml5 />,
    title: "HTML",
    description: "",
    category: categories.development,
    tags: [tags.tool],
  },
  illustrator: {
    icon: <DiIllustrator />,
    title: "Illustrator",
    description: "",
    category: categories.design,
    tags: [tags.tool],
  },
  inVision: {
    icon: <FaInvision />,
    title: "InVision",
    description: "",
    category: categories.design,
    tags: [tags.tool],
  },
  javaScript: {
    icon: <FaJsSquare />,
    title: "JavaScript",
    description: "",
    category: categories.development,
    tags: [tags.tool],
  },
  journeyMaps: {
    icon: <FaMap />,
    title: "Journey mapping",
    description: "",
    category: categories.design,
    tags: [tags.technique],
  },
  lucidChart: {
    icon: <MdConstruction />,
    title: "LucidChart",
    description: "",
    category: categories.design,
    tags: [tags.tool],
  },
  mockups: {
    icon: <FaDraftingCompass />,
    title: "Mockups",
    description: "",
    category: categories.design,
    tags: [tags.technique],
  },
  mongoDB: {
    icon: <DiMongodb />,
    title: "Mongo DB",
    description: "",
    category: categories.development,
    tags: [tags.tool],
  },
  mui: {
    icon: <SiMui />,
    title: "Material UI",
    description: "Component library for the LEADS frontend.",
    category: categories.development,
    tags: [tags.tool],
    evidence: [{ label: "LEADS", href: "/projects/leads/" }],
  },
  npm: {
    icon: <FaNpm />,
    title: "npm",
    description: "",
    category: categories.development,
    tags: [tags.tool],
  },
  nextJS: {
    icon: <SiNextdotjs />,
    title: "NEXT.js",
    description: "Set up authentication for the Omaha SAKI Dashboard.",
    category: categories.development,
    tags: [tags.tool],
    evidence: [
      { label: "Omaha SAKI Dashboard", href: "/projects/saki-dashboard/" },
    ],
  },
  nodeJS: {
    icon: <FaNodeJs />,
    title: "Node.js",
    description: "",
    category: categories.development,
    tags: [tags.tool],
  },
  personas: {
    icon: <BsPersonLinesFill />,
    title: "Personas",
    description: "",
    category: categories.design,
    tags: [tags.technique],
  },
  photoshop: {
    icon: <DiPhotoshop />,
    title: "Photoshop",
    description: "",
    category: categories.design,
    tags: [tags.tool],
  },
  protoIO: {
    icon: <SiProtodotio />,
    title: "Proto.io",
    description: "",
    category: categories.design,
    tags: [tags.tool],
  },
  react: {
    icon: <FaReact />,
    title: "React",
    description: "Built the LEADS frontend and the Deepict prototype.",
    category: categories.development,
    tags: [tags.tool],
    evidence: [
      { label: "LEADS", href: "/projects/leads/" },
      { label: "Deepict", href: "/projects/deepict/" },
    ],
  },
  redux: {
    icon: <SiRedux />,
    title: "Redux",
    description: "",
    category: categories.development,
    tags: [tags.tool],
  },
  responsiveDesign: {
    icon: <GiResize />,
    title: "Responsive design",
    description: "",
    category: categories.development,
    tags: [tags.technique],
  },
  rest: {
    icon: <AiFillApi />,
    title: "API integration",
    description: "",
    category: categories.development,
    tags: [tags.technique],
  },
  scrum: {
    icon: <DiScrum />,
    title: "Scrum",
    description: "",
    category: categories.development,
    tags: [tags.technique],
  },
  userTesting: {
    icon: <AiFillExperiment />,
    title: "User testing",
    description: "",
    category: categories.design,
    tags: [tags.technique],
  },
  wireframing: {
    icon: <RxFrame />,
    title: "Wireframing",
    description: "",
    category: categories.design,
    tags: [tags.technique],
  },
  xd: {
    icon: <TbBrandAdobeXd />,
    title: "XD",
    description: "Homepage mockup for Your Omaha.",
    category: categories.design,
    tags: [tags.tool],
    evidence: [{ label: "Your Omaha", href: "/projects/your-omaha/" }],
  },
  // perl
  perl: {
    icon: <DiPerl />,
    title: "Perl",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // gcp
  gcp: {
    icon: <DiGoogleCloudPlatform />,
    title: "GCP",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // travisCI
  travisCI: {
    icon: <DiTravis />,
    title: "TravisCI",
    description: "Testing and deployment for Deepict.",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
    evidence: [{ label: "Deepict", href: "/projects/deepict/" }],
  },
  // Firebase
  firebase: {
    icon: <SiFirebase />,
    title: "Firebase",
    description: "Hosting and backend for the Deepict prototype.",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
    evidence: [{ label: "Deepict", href: "/projects/deepict/" }],
  },
  // Ionic
  ionic: {
    icon: <SiIonic />,
    title: "Ionic",
    description: "Packaged the Deepict prototype as a progressive web app.",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
    evidence: [{ label: "Deepict", href: "/projects/deepict/" }],
  },
  // React-native
  reactNative: {
    icon: <FaReact />,
    title: "React Native",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // Java
  java: {
    icon: <DiJava />,
    title: "Java",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // C
  c: {
    icon: <DiTerminal />,
    title: "C",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // Python
  python: {
    icon: <DiPython />,
    title: "Python",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // Sketch
  sketch: {
    icon: <FaSketch />,
    title: "Sketch",
    description: "",
    category: categories.design,
    tags: [tags.tool, tags.aquainted],
  },
  // Bootstrap
  bootstrap: {
    icon: <FaBootstrap />,
    title: "Bootstrap",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // Wordpress
  wordpress: {
    icon: <DiWordpress />,
    title: "Wordpress",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // Express
  express: {
    icon: <SiExpress />,
    title: "Express",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // Jest
  jest: {
    icon: <SiJest />,
    title: "Jest",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // Typescript
  typescript: {
    icon: <SiTypescript />,
    title: "Typescript",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // Interactive prototyping
  interactivePrototyping: {
    icon: <RiFlowChart />,
    title: "Interactive prototyping",
    description: "",
    category: categories.design,
    tags: [tags.technique],
  },
  // Scamper
  scamper: {
    icon: <FaLightbulb />,
    title: "SCAMPER",
    description: "",
    category: categories.design,
    tags: [tags.technique],
  },
  // Mind mapping
  mindMapping: {
    icon: <RiMindMap />,
    title: "Mind mapping",
    description: "",
    category: categories.design,
    tags: [tags.technique],
  },
  // Norman's principles of design
  normanDesign: {
    icon: <BsDoorOpenFill />,
    title: "Norman's principles of design",
    description: "",
    category: categories.design,
    tags: [tags.knowledge],
  },
  // Gestalt principles
  gestaltPrinciples: {
    icon: <MdWorkspaces />,
    title: "Principles of gestalt",
    description: "",
    category: categories.design,
    tags: [tags.knowledge],
  },
  // Shneiderman's golden rules
  shneidermanRules: {
    icon: <AiFillGold />,
    title: "Shneiderman's 8 golden rules",
    description: "",
    category: categories.design,
    tags: [tags.knowledge],
  },
  // sockets
  sockets: {
    icon: <AiFillApi />,
    title: "Sockets",
    description: "",
    category: categories.development,
    tags: [tags.technique, tags.aquainted],
  },
  serverless: {
    icon: <SiServerless />,
    title: "Serverless architecture",
    description: "",
    category: categories.development,
    tags: [tags.technique, tags.aquainted],
  },
  architecture: {
    icon: <FaBuilding />,
    title: "Scalable architecture",
    description: "",
    category: categories.development,
    tags: [tags.knowledge],
  },
  bigO: {
    icon: <CgPerformance />,
    title: "Big O performance",
    description: "",
    category: categories.development,
    tags: [tags.knowledge],
  },
  // aws
  aws: {
    icon: <FaAws />,
    title: "AWS",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // cypress
  cypress: {
    icon: <SiCypress />,
    title: "Cypress",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  // typography
  typography: {
    icon: <RiFontSize2 />,
    title: "Typographic design",
    description: "",
    category: categories.design,
    tags: [tags.knowledge],
  },
  // mockplus
  mockplus: {
    icon: <RxFrame />,
    title: "Mockplus",
    description: "",
    category: categories.design,
    tags: [tags.tool, tags.aquainted],
  },
  // premiere
  premiere: {
    icon: <TbBrandAdobePremiere />,
    title: "Premiere",
    description: "",
    category: categories.design,
    tags: [tags.tool, tags.aquainted],
  },
  // inDesign
  inDesign: {
    icon: <TbBrandAdobeIndesign />,
    title: "inDesign",
    description: "",
    category: categories.design,
    tags: [tags.tool, tags.aquainted],
  },
  // sass
  sass: {
    icon: <FaSass />,
    title: "Sass",
    description: "",
    category: categories.development,
    tags: [tags.tool, tags.aquainted],
  },
  creativity: {
    icon: <FaLightbulb />,
    title: "Creativity",
    description: "",
    category: categories.personal,
    tags: [tags.technique],
  },
  problemSolving: {
    icon: <MdAutoFixHigh />,
    title: "Problem Solving",
    description: "",
    category: categories.personal,
    tags: [tags.technique],
  },
  communication: {
    icon: <AiFillMessage />,
    title: "Communication",
    description: "",
    category: categories.personal,
    tags: [tags.tool],
  },
  teamwork: {
    icon: <MdGroups />,
    title: "Teamwork",
    description: "",
    category: categories.personal,
    tags: [tags.tool],
  },
  curiousity: {
    icon: <BsFillPatchQuestionFill />,
    title: "Curiosity",
    description: "",
    category: categories.personal,
    tags: [tags.tool],
  },
}
