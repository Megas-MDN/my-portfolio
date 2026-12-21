import { createContext, useContext } from "react";
import type { Dictionary } from "./en";
import type { Lang, Localized } from "./types";

export interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
  /** Pick the current language from a Localized value */
  l: <T>(value: Localized<T>) => T;
}

export const I18nContext = createContext<I18nValue | null>(null);

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
