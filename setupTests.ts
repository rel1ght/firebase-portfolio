import "@testing-library/jest-dom"

// jsdom has no IntersectionObserver, which framer-motion's whileInView
// needs, and no ResizeObserver, which tooltip positioning probes for.
// These inert stubs keep renders mounted (never intersecting) instead
// of throwing during render.
Object.defineProperty(globalThis, "IntersectionObserver", {
  configurable: true,
  value: class IntersectionObserverStub {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  },
})

Object.defineProperty(globalThis, "ResizeObserver", {
  configurable: true,
  value: class ResizeObserverStub {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  },
})
