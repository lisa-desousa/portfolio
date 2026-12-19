import { cvFiles, fullName } from "../../data/Profile.ts";
import { featured } from "../../data/Projects.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./Hero.module.css";

// The data-intro-step attributes and #prompt-text are used by the intro (components/Intro/Intro.css)
export default function Hero() {
  const { lang, t } = useLanguage();

  return (
    <section id="top" className={styles.hero}>
      <div className={`wrap grid-12 ${styles.inner}`}>
        <div className={styles.text}>
          <p className={`mono-lg ${styles.prompt}`} aria-hidden="true">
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

        {/* a mouse shortcut to the projects: the button above already goes there, so it is
            kept out of the tab order and away from screen readers */}
        <a
          className={`frame ${styles.window}`}
          href="#projects"
          data-intro-step="window"
          tabIndex={-1}
          aria-hidden="true"
        >
          <div className={styles.bar}>
            <i />
            <i />
            <i />
            <span className="mono">{featured.id}.tsx</span>
          </div>
          <div className={styles.picture}>
            <img src={featured.images[0]} alt="" />
          </div>
        </a>
      </div>
    </section>
  );
}
