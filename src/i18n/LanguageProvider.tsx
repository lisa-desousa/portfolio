import { useEffect, useState } from "react";
import type { Language } from "../types/TranslationsType";
import { LanguageContext, translations } from "./LanguageContext.ts";

function isLanguage(value: string | null): value is Language {
  return value === "sv" || value === "en";
}

// 1. sparat val, 2. det första av svenska/engelska som finns bland webbläsarens
// föredragna språk, 3. annars svenska
function getInitialLanguage(): Language {
  const saved = localStorage.getItem("lang");
  if (isLanguage(saved)) return saved;

  for (const browserLang of navigator.languages) {
    const code = browserLang.slice(0, 2).toLowerCase();
    if (isLanguage(code)) return code;
  }
  return "sv";
}

export default function LanguageProvider(props: { children: React.ReactNode }) {
  const [lang, setLangState] = useState(getInitialLanguage);

  // <html lang> hjälper skärmläsare att uttala texten rätt
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // sparas bara när besökaren själv väljer, precis som temat
  function setLang(newLang: Language) {
    setLangState(newLang);
    localStorage.setItem("lang", newLang);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {props.children}
    </LanguageContext.Provider>
  );
}
