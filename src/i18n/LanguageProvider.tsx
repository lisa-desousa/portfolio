import { useEffect, useState } from "react";
import type { Language } from "../types/TranslationsType";
import { loadSetting, saveSetting } from "../utils/storage.ts";
import { LanguageContext, translations } from "./LanguageContext.ts";

function isLanguage(value: string | null): value is Language {
  return value === "sv" || value === "en";
}

function getInitialLanguage(): Language {
  const saved = loadSetting("lang");
  if (isLanguage(saved)) return saved;

  for (const browserLang of navigator.languages) {
    const code = browserLang.slice(0, 2).toLowerCase();
    if (isLanguage(code)) return code;
  }
  return "sv";
}

export default function LanguageProvider(props: { children: React.ReactNode }) {
  const [lang, setLangState] = useState(getInitialLanguage);

  // <html lang> helps screen readers pronounce the text correctly
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // only saved when the visitor chooses, so the browser's languages decide otherwise
  function setLang(newLang: Language) {
    setLangState(newLang);
    saveSetting("lang", newLang);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {props.children}
    </LanguageContext.Provider>
  );
}
