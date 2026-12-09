import { cvDownloadName, cvFiles } from "../../data/CV.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import LanguageToggle from "../LanguageToggle/LanguageToggle.tsx";
import ThemeToggle from "../ThemeToggle/ThemeToggle.tsx";
import styles from "./Header.module.css";

const sectionIds = ["about", "projects", "contact"] as const;

export default function Header() {
  const { lang, t } = useLanguage();

  return (
    // id is used by the intro (components/Intro)
    <header id="site-header" className={styles.header}>
      <div className={`wrap ${styles.inner}`}>
        <a className={styles.skip} href="#page">
          {t.skipLink}
        </a>
        <a className={styles.logo} href="#top">
          <span className="tilde">~/</span>lisa-desousa
        </a>

        <nav className={styles.nav}>
          {sectionIds.map((id) => (
            <a key={id} className="link" href={`#${id}`}>
              {t.sections[id]}
            </a>
          ))}
        </nav>

        <div className={styles.tools}>
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <a
          className={`btn btn-secondary ${styles.cv}`}
          href={cvFiles[lang]}
          download={cvDownloadName}
        >
          {t.cv.download}
        </a>
      </div>
    </header>
  );
}
