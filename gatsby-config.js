/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.org/docs/gatsby-config/
 */

module.exports = {
  // Automatic JSX runtime: components are authored without importing
  // React solely for JSX (the default classic runtime needs it).
  jsxRuntime: `automatic`,
  plugins: [
    `gatsby-plugin-postcss`,
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-plugin-sharp`,
      // "auto" lets the browser pick modern formats (webp/avif)
      // instead of always serving the original jpg/png bytes.
      options: { defaults: { formats: ["auto", "webp", "jpg"] } },
    },
    `gatsby-transformer-sharp`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        // The unique name for each instance
        name: `static`,
        // Path to the directory
        path: `${__dirname}/static/`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        // Images imported by components (e.g. StaticImage in
        // src/components/projects/projectImage.js) must live under a
        // sourced directory for the sharp pipeline to process them.
        name: `assets`,
        path: `${__dirname}/src/assets/`,
      },
    },
  ],
}
