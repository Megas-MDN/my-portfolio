import "@testing-library/jest-dom/vitest";

// jsdom doesn't implement scrolling APIs
Element.prototype.scrollIntoView = () => {};
