import { fullName } from "../../data/About.ts";
import { cvFiles } from "../../data/CV.ts";
import { heroImage } from "../../data/Projects.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./Hero.module.css";

// The data-intro-step attributes and #prompt-text are used by the intro (components/Intro/Intro.css)
export default function Hero() {
  const { lang, t } = useLanguage();

  return (
    <section id="top" className={styles.hero}>
      <div className={`wrap grid-12 ${styles.inner}`}>
        <div className={styles.text}>
          <p className={styles.prompt} aria-hidden="true">
            ${" "}
            <span id="prompt-text" className={styles.command}>
              whoami
            </span>
            <span className={styles.caret} />
          </p>

          <h1 className={styles.title} data-intro-step="name">
            {fullName}, <span className={styles.role}>{t.hero.role}</span>
          </h1>

          <p className={styles.lead} data-intro-step="lead">
            <strong>{t.hero.leadStrong}</strong> {t.hero.leadRest}
          </p>

          <div className={styles.buttons} data-intro-step="lead">
            <a className="btn btn-primary" href="#projects">
              {t.hero.seeProjects}
            </a>
            <a
              className="btn btn-secondary"
              href={cvFiles[lang]}
              target="_blank"
              rel="noreferrer"
            >
              {t.cv.view}
            </a>
          </div>
        </div>

        <a className={`frame ${styles.window}`} href="#projects" data-intro-step="window">
          <div className={styles.bar} aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="mono">{heroImage.fileName}</span>
          </div>
          <div className={styles.picture}>
            <img src={heroImage.src} alt={t.hero.imageAlt} />
          </div>
        </a>
      </div>
    </section>
  );
}
