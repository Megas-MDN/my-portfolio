import "@testing-library/jest-dom/vitest";

// jsdom doesn't implement scrolling APIs
Element.prototype.scrollIntoView = () => {};

// Run tests as a reduced-motion user: no smooth scroll, no GSAP reveals, static map
window.matchMedia = (query: string) =>
  ({
    matches: query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }) as MediaQueryList;
