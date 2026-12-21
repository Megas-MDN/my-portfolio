import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { projects } from "./data/projects";

beforeEach(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.history.replaceState(null, "", "/");
});

test("renders every section on a single page", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: /full stack developer/i })).toBeInTheDocument();
  for (const name of ["Projects", "About", "Contact"]) {
    expect(screen.getByRole("region", { name })).toBeInTheDocument();
  }
});

test("navigation links point to section anchors that exist", () => {
  const { container } = render(<App />);
  const nav = screen.getByRole("navigation", { name: "Main" });
  const links = within(nav).getAllByRole("link");
  expect(links.map((l) => l.textContent)).toEqual(["Home", "Projects", "About", "Contact"]);
  for (const link of links) {
    const id = link.getAttribute("href")!.slice(1);
    expect(container.querySelector(`#${id}`)).not.toBeNull();
  }
});

test("renders every project from the data file", () => {
  render(<App />);
  const section = screen.getByRole("region", { name: "Projects" });
  expect(projects.length).toBeGreaterThan(0);
  for (const project of projects) {
    expect(within(section).getByRole("heading", { name: project.title })).toBeInTheDocument();
  }
});

test("project titles are unique (used as React keys)", () => {
  const titles = projects.map((p) => p.title);
  expect(new Set(titles).size).toBe(titles.length);
});

test("back to top button appears after scrolling and scrolls to the top", () => {
  render(<App />);
  expect(screen.queryByRole("button", { name: /back to top/i })).not.toBeInTheDocument();

  Object.defineProperty(window, "scrollY", { value: 800, configurable: true });
  fireEvent.scroll(window);

  const button = screen.getByRole("button", { name: /back to top/i });
  fireEvent.click(button);
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
  expect(document.activeElement).toBe(document.getElementById("top"));

  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
});

test("mobile menu toggle exposes its state", () => {
  render(<App />);
  const toggle = screen.getByRole("button", { name: /open menu/i });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  expect(screen.getByRole("button", { name: /close menu/i })).toHaveAttribute("aria-expanded", "true");
});

test("old multi-page links are redirected to section anchors", () => {
  window.history.replaceState(null, "", "/#/projects");
  render(<App />);
  expect(window.location.hash).toBe("#projects");
});
