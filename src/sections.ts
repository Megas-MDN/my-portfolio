import type { Dictionary } from "./i18n/en";

export const sections = [
  { id: "home" },
  { id: "impact" },
  { id: "experience" },
  { id: "skills" },
  { id: "projects" },
  { id: "about" },
  { id: "contact" },
] as const satisfies readonly { id: keyof Dictionary["nav"] }[];

export type SectionId = (typeof sections)[number]["id"];

/** Links shown in the header menu (the brand already links home) */
export const menuSections: SectionId[] = ["experience", "skills", "projects", "about", "contact"];

export const sectionIds: readonly string[] = sections.map((s) => s.id);

export const sectionNumber = (id: SectionId) => String(sectionIds.indexOf(id)).padStart(2, "0");
