import Section from "../../components/Section/Section.tsx";
import { stack } from "../../data/Stack.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./About.module.css";

export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" label={t.sections.about}>
      <div className="grid-12">
        <div className={styles.main}>
          <h2>{t.about.heading}</h2>
          <p className={styles.intro}>{t.about.intro}</p>
          <p className={styles.more}>{t.about.ecommerce}</p>
        </div>

        <div className={styles.side}>
          <h3 className={`mono ${styles.stackHeading}`}>{t.about.stackHeading}</h3>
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
