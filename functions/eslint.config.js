const promise = require("eslint-plugin-promise")

module.exports = [
  promise.configs["flat/recommended"],
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: {
        console: "readonly",
        process: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        exports: "writable",
        module: "writable",
        require: "readonly",
      },
    },
    rules: {
      eqeqeq: "error",
      "no-alert": "error",
      "no-eval": "error",
      "no-throw-literal": "error",
      "consistent-return": "warn",
      "array-callback-return": "warn",
    },
  },
]
