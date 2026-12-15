const React = require("react")

function Particles() {
  return null
}

function ParticlesProvider({ children }) {
  return React.createElement(React.Fragment, null, children)
}

module.exports = Particles
module.exports.default = Particles
module.exports.Particles = Particles
module.exports.ParticlesProvider = ParticlesProvider
