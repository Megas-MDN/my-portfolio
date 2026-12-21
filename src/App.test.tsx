import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "./App";
import { projects } from "./data/projects";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

test("renders the home hero", () => {
  renderAt("/");
  expect(screen.getByRole("heading", { name: /full stack developer/i })).toBeInTheDocument();
});

test("renders every project from the data file on the projects page", () => {
  renderAt("/projects");
  expect(projects.length).toBeGreaterThan(0);
  for (const project of projects) {
    expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
  }
  expect(screen.queryByText(/ongoing projects/i)).not.toBeInTheDocument();
});

test("project titles are unique (used as React keys)", () => {
  const titles = projects.map((p) => p.title);
  expect(new Set(titles).size).toBe(titles.length);
});

test("renders the not found page for unknown routes", () => {
  renderAt("/does-not-exist");
  expect(screen.getByRole("heading", { name: /sorry!/i })).toBeInTheDocument();
});
