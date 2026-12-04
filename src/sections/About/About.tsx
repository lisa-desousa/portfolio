import Section from "../../components/Section/Section.tsx";
import { aboutData } from "../../data/About.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./About.module.css";

export default function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" title={aboutData.name} className={styles.section}>
      <p>{t.about.description}</p>
    </Section>
  );
}
