import React, { type ReactNode } from "react"

function Particles(): null {
  return null
}

function ParticlesProvider({ children }: { children?: ReactNode }) {
  return React.createElement(React.Fragment, null, children)
}

export default Particles
export { Particles, ParticlesProvider }
