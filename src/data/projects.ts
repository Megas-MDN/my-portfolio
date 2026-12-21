import type { Project } from "../types/portfolio";
import data from "./projects.json";

// Projects are listed in the order they appear in projects.json.
export const projects: Project[] = data satisfies Project[];
