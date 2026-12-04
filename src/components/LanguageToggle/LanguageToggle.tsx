import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./LanguageToggle.module.css";

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={t.switchLanguage}
      title={t.switchLanguage}
      onClick={() => setLang(lang === "sv" ? "en" : "sv")}
    >
      {/* båda språken syns, det valda är markerat */}
      <span className={lang === "sv" ? styles.active : undefined}>SV</span>
      <span aria-hidden="true">/</span>
      <span className={lang === "en" ? styles.active : undefined}>EN</span>
    </button>
  );
}
