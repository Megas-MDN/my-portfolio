import { en } from "../i18n/en";
import { pt } from "../i18n/pt";
import { experience } from "./experience";
import { places } from "./places";
import { projects } from "./projects";
import { education, metrics, skills } from "./profile";

/** Same keys and same array lengths at every level */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  }
  return typeof value;
}

test("Portuguese dictionary matches the English one", () => {
  expect(shape(pt)).toEqual(shape(en));
});

const localizedFilled = (v: { en: unknown; pt: unknown }) => {
  expect(v.en).toBeTruthy();
  expect(v.pt).toBeTruthy();
};

test("every experience is complete in both languages and lands on a known place", () => {
  for (const job of experience) {
    expect(places[job.place]).toBeDefined();
    localizedFilled(job.role);
    localizedFilled(job.location);
    expect(job.highlights.en.length).toBeGreaterThan(0);
    expect(job.highlights.pt.length).toBe(job.highlights.en.length);
    expect(job.start <= job.end).toBe(true);
  }
});

test("experience is in chronological order", () => {
  const starts = experience.map((j) => j.start);
  expect(starts).toEqual([...starts].sort());
});

test("projects have unique titles and text in both languages", () => {
  const titles = projects.map((p) => p.title);
  expect(new Set(titles).size).toBe(titles.length);
  projects.forEach((p) => localizedFilled(p.text));
  expect(projects.filter((p) => p.featured).length).toBeGreaterThanOrEqual(1);
});

test("profile blocks are translated", () => {
  metrics.forEach((m) => localizedFilled(m.label));
  skills.forEach((s) => localizedFilled(s.name));
  education.forEach((e) => localizedFilled(e.degree));
});
