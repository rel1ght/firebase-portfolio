import "@testing-library/jest-dom"

// jsdom has no IntersectionObserver, which framer-motion's whileInView
// needs; this inert stub keeps reveals mounted (never intersecting)
// instead of throwing during render.
global.IntersectionObserver = class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
