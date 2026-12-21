import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "./App";

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify({ projects: [], results: [] }))),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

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

test("renders the not found page for unknown routes", () => {
  renderAt("/does-not-exist");
  expect(screen.getByRole("heading", { name: /sorry!/i })).toBeInTheDocument();
});
