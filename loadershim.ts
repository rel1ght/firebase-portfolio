interface PortfolioLoaderShim {
  enqueue: jest.Mock
  hovering: jest.Mock
}

declare global {
  var ___loader: PortfolioLoaderShim

  interface Window {
    ___navigate: jest.Mock
  }
}

globalThis.___loader = {
  enqueue: jest.fn(),
  hovering: jest.fn(),
}

window.___navigate = jest.fn()
