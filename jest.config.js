module.exports = {
  transform: {
    "^.+\\.jsx?$": `<rootDir>/jest-preprocess.js`,
  },
  moduleNameMapper: {
    ".+\\.(css|sass|scss)$": `identity-obj-proxy`,
    ".+\\.(jpg|jpeg|png|gif|ico|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$": `<rootDir>/__mocks__/file-mock.js`,
    "^react-typist-component$": `<rootDir>/__mocks__/react-typist-component.js`,
    // Canvas particle engine is decorative and ESM-only; mock it in tests
    "^@tsparticles/react$": `<rootDir>/__mocks__/tsparticles-react.js`,
    "^@tsparticles/slim$": `<rootDir>/__mocks__/tsparticles-slim.js`,
  },
  testPathIgnorePatterns: [`node_modules`, `\\.cache`, `<rootDir>.*/public`],
  transformIgnorePatterns: [`node_modules/(?!(gatsby|gatsby-script|gatsby-link)/)`],
  globals: {
    __PATH_PREFIX__: ``,
  },
  testEnvironment: `jsdom`,
  testEnvironmentOptions: {
    url: `http://localhost`,
  },
  setupFiles: [`<rootDir>/loadershim.js`],
  setupFilesAfterEnv: [`<rootDir>/setupTests.js`],
}
