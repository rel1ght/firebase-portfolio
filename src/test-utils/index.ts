export {
  render,
  screen,
  within,
  waitFor,
  fireEvent,
} from "@testing-library/react"
export { default as userEvent } from "@testing-library/user-event"

// jsdom has no matchMedia; components probe it for reduced-motion and
// viewport queries. Stubs install the smallest MediaQueryList-shaped
// surface those probes read, and removal is configurable so each
// scenario starts clean.
export function stubMatchMedia(
  matchesForQuery: (query: string) => boolean
): void {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: jest.fn((query: string) => ({
      matches: matchesForQuery(query),
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    })),
  })
}

export function unstubMatchMedia(): void {
  Reflect.deleteProperty(window, "matchMedia")
}
