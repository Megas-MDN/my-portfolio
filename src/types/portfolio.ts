import type { Localized } from "../i18n/types";

export interface Project {
  title: string;
  /** Shown as a large "exhibit" card instead of in the compact list */
  featured?: boolean;
  text: Localized;
  /** Image/GIF URL shown on the card */
  imgsrc: string;
  /** Live demo URL */
  view: string;
  /** Source code URL */
  source: string;
}
