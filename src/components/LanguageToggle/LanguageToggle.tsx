import { useLanguage } from "../../i18n/LanguageContext.ts";
import { languages, type Language } from "../../types/TranslationsType";
import styles from "./LanguageToggle.module.css";

// read out by screen readers instead of the letters "s v"
const names: Record<Language, string> = { sv: "Svenska", en: "English" };

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className={`mono ${styles.toggle}`} role="group" aria-label={t.language}>
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          className={styles.option}
          aria-pressed={code === lang}
          lang={code}
          aria-label={names[code]}
          title={code === lang ? undefined : t.switchLanguage}
          onClick={() => setLang(code)}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
