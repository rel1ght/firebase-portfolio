import type { Config } from "jest"

const config: Config = {
  transform: {
    "^.+\\.[tj]sx?$": [
      "babel-jest",
      {
        presets: [
          ["babel-preset-gatsby", { reactRuntime: "automatic" }],
          ["@babel/preset-typescript", { isTSX: true, allExtensions: true }],
        ],
      },
    ],
  },
  moduleNameMapper: {
    ".+\\.(css|sass|scss)$": `identity-obj-proxy`,
    ".+\\.(jpg|jpeg|png|gif|ico|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$": `<rootDir>/__mocks__/file-mock.ts`,
    // Canvas particle engine is decorative and ESM-only; mock it in tests
    "^@tsparticles/react$": `<rootDir>/__mocks__/tsparticles-react.ts`,
    "^@tsparticles/slim$": `<rootDir>/__mocks__/tsparticles-slim.ts`,
    "^@tsparticles/plugin-manual-particles$": `<rootDir>/__mocks__/tsparticles-plugin-manual-particles.ts`,
  },
  testPathIgnorePatterns: [`node_modules`, `\\.cache`, `<rootDir>.*/public`],
  transformIgnorePatterns: [
    `node_modules/(?!(gatsby|gatsby-script|gatsby-link)/)`,
  ],
  globals: {
    __PATH_PREFIX__: ``,
  },
  testEnvironment: `jsdom`,
  testEnvironmentOptions: {
    url: `http://localhost`,
  },
  setupFiles: [`<rootDir>/loadershim.ts`],
  setupFilesAfterEnv: [`<rootDir>/setupTests.ts`],
}

export default config
