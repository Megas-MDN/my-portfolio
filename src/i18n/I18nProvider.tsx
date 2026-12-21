import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { en } from "./en";
import { pt } from "./pt";
import { I18nContext, type I18nValue } from "./I18nContext";
import { languages, type Lang, type Localized } from "./types";

const STORAGE_KEY = "lang";
const dictionaries = { en, pt };
const htmlLang: Record<Lang, string> = { en: "en", pt: "pt-BR" };

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && (languages as readonly string[]).includes(saved)) return saved as Lang;
  } catch {
    // storage unavailable (private mode): fall through
  }
  return navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const t = dictionaries[lang];

  useEffect(() => {
    document.documentElement.lang = htmlLang[lang];
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, t, l: <T,>(v: Localized<T>) => v[lang] }),
    [lang, setLang, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
