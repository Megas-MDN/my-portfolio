export const languages = ["en", "pt"] as const;
export type Lang = (typeof languages)[number];

/** A value written in every supported language. */
export type Localized<T = string> = Record<Lang, T>;
