import Section from "../../components/Section/Section.tsx";
import { stack } from "../../data/Stack.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./About.module.css";

export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" label={t.sections.about}>
      <div className={styles.grid}>
        <div className={styles.main}>
          <h2 className={styles.heading}>{t.about.heading}</h2>
          <p className={styles.intro}>{t.about.intro}</p>
          <p className={styles.more}>{t.about.ecommerce}</p>
        </div>

        <div className={styles.side}>
          <p className={styles.ux}>{t.about.ux}</p>
          <ul className={styles.stack}>
            {stack.map((item) => (
              <li key={item.category}>
                {item.tools}
                <span className="mono">{t.stack[item.category]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
