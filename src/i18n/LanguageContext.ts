import { createContext, useContext } from "react";
import { en } from "../data/locales/en.ts";
import { sv } from "../data/locales/sv.ts";
import type { Language, Translations } from "../types/TranslationsType";

export const translations: Record<Language, Translations> = { sv, en };

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  // texterna för det valda språket
  t: Translations;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

// används i komponenterna: const { t } = useLanguage();
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage måste användas inuti <LanguageProvider>");
  }
  return context;
}
