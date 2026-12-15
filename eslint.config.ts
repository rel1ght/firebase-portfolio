import js from "@eslint/js"
import type { Plugin } from "@eslint/core"
import { defineConfig, globalIgnores } from "eslint/config"
import globals from "globals"
import jsxA11y from "eslint-plugin-jsx-a11y"
import react from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import tseslint from "typescript-eslint"

export default defineConfig([
  // functions/ is a separate package with its own lint setup; static/js
  // is vendored legacy served as-is, not source to lint.
  globalIgnores([".cache/**", "public/**", "functions/**", "static/js/**"]),
  js.configs.recommended,
  ...tseslint.configs.recommended,
  // The react and jsx-a11y plugin types index their flat configs, so
  // each access is possibly-undefined to the checker even though the
  // keys exist at runtime.
  ...(react.configs.flat.recommended ? [react.configs.flat.recommended] : []),
  ...(react.configs.flat["jsx-runtime"]
    ? [react.configs.flat["jsx-runtime"]]
    : []),
  ...(jsxA11y.flatConfigs.recommended ? [jsxA11y.flatConfigs.recommended] : []),
  {
    files: ["**/*.{js,ts,tsx}"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
      },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      // The plugin's own config types are broader than @types/eslint's
      // Plugin shape; only its rules are registered here.
      "react-hooks": reactHooks as unknown as Plugin,
    },
    settings: {
      react: { version: "detect" },
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      // Typed props supersede runtime prop-types checks.
      "react/prop-types": "off",
      // Prose apostrophes are all over the copy; the parser already
      // rejects the raw `>`/`}` cases this rule guards.
      "react/no-unescaped-entities": "off",
    },
  },
  {
    // jest.mock factories must require() inside the factory because
    // hoisting forbids referencing imported bindings there.
    files: ["**/*.test.{js,ts,tsx}"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
  {
    // CommonJS entry points loaded directly by Node/Gatsby tooling
    // that have not moved to TypeScript yet.
    files: ["gatsby-node.js", "jest-preprocess.js", "wipe-dependencies.js"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
])
