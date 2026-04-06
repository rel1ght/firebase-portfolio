const React = require("react")

function Typist({ children, ...props }) {
  return React.createElement(
    "span",
    { "data-testid": "typist-mock", ...props },
    children
  )
}

Typist.Delay = function TypistDelay() {
  return null
}

Typist.Backspace = function TypistBackspace() {
  return null
}

module.exports = Typist
module.exports.default = Typist
