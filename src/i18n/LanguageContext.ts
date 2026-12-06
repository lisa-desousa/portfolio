import { createContext, useContext } from "react";
import { en } from "../data/locales/en.ts";
import { sv } from "../data/locales/sv.ts";
import type { Language, Translations } from "../types/TranslationsType";

export const translations: Record<Language, Translations> = { sv, en };

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return context;
}
