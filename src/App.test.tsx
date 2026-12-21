import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { I18nProvider } from "./i18n/I18nProvider";
import { projects } from "./data/projects";
import { experience } from "./data/experience";

function renderApp() {
  return render(
    <I18nProvider>
      <App />
    </I18nProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.history.replaceState(null, "", "/");
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
});

test("renders every section on a single page", () => {
  renderApp();
  expect(screen.getByRole("heading", { level: 1, name: /full stack developer/i })).toBeInTheDocument();
  for (const name of [
    /measured in production/i,
    /one home base/i,
    /the toolbox/i,
    /exhibits from the workbench/i,
    /engineer by training/i,
    /let's build something/i,
  ]) {
    expect(screen.getByRole("region", { name })).toBeInTheDocument();
  }
});

test("header links point to sections that exist", () => {
  const { container } = renderApp();
  const nav = screen.getByRole("navigation", { name: "Main" });
  const links = within(nav).getAllByRole("link");
  expect(links.map((l) => l.textContent)).toEqual(["Experience", "Skills", "Projects", "About", "Contact"]);
  for (const link of links) {
    expect(container.querySelector(link.getAttribute("href")!)).not.toBeNull();
  }
});

test("shows every job, newest last, each with a map scene", () => {
  const { container } = renderApp();
  const section = screen.getByRole("region", { name: /one home base/i });
  const titles = within(section).getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
  experience.forEach((job, i) => expect(titles[i]).toContain(job.company));
  for (const job of experience) {
    expect(container.querySelector(`[data-scene="exp-${job.id}"]`)).not.toBeNull();
  }
});

test("renders featured projects as exhibits and the rest in the list", () => {
  renderApp();
  const section = screen.getByRole("region", { name: /exhibits from the workbench/i });
  for (const project of projects) {
    expect(within(section).getByText(project.title)).toBeInTheDocument();
  }
  expect(within(section).getAllByRole("article")).toHaveLength(projects.filter((p) => p.featured).length);
});

test("switches the whole page to Portuguese and remembers it", () => {
  renderApp();
  const pt = screen.getByRole("button", { name: "pt" });
  fireEvent.click(pt);
  expect(pt).toHaveAttribute("aria-pressed", "true");
  expect(document.documentElement.lang).toBe("pt-BR");
  expect(screen.getByRole("region", { name: /cinco times, uma base/i })).toBeInTheDocument();
  expect(screen.getByRole("navigation", { name: "Principal" })).toBeInTheDocument();
  expect(localStorage.getItem("lang")).toBe("pt");
});

test("offers the CV for download", () => {
  renderApp();
  const links = screen.getAllByRole("link", { name: /download cv/i });
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    expect(link).toHaveAttribute("download");
    expect(link.getAttribute("href")).toMatch(/cv\/.+\.pdf$/);
  }
});

test("back to top button appears after scrolling and returns focus to the top", () => {
  renderApp();
  expect(screen.queryByRole("button", { name: /back to top/i })).not.toBeInTheDocument();

  Object.defineProperty(window, "scrollY", { value: 800, configurable: true });
  fireEvent.scroll(window);

  fireEvent.click(screen.getByRole("button", { name: /back to top/i }));
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0 });
  expect(document.activeElement).toBe(document.getElementById("top"));
});

test("mobile menu toggle exposes its state", () => {
  renderApp();
  const toggle = screen.getByLabelText(/open menu/i);
  expect(toggle.tagName).toBe("BUTTON");
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  // display:none at desktop widths (what jsdom renders), so check the label itself
  expect(toggle).toHaveAttribute("aria-label", "Close menu");
});

test("old multi-page links are redirected to section anchors", () => {
  window.history.replaceState(null, "", "/#/projects");
  renderApp();
  expect(window.location.hash).toBe("#projects");
});
