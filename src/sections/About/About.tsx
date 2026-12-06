import { FaDownload, FaFile } from "react-icons/fa";
import ActionLink from "../../components/ActionLink/ActionLink.tsx";
import Section from "../../components/Section/Section.tsx";
import { aboutData } from "../../data/About.ts";
import { cvDownloadName, cvFiles } from "../../data/CV.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./About.module.css";

export default function About() {
  const { lang, t } = useLanguage();
  const cvFile = cvFiles[lang];

  return (
    <Section id="about" title={aboutData.name} className={styles.section}>
      <p>{t.about.description}</p>

      <div className={styles.actions}>
        <ActionLink href={cvFile} icon={<FaFile />} newTab>
          {t.cv.view}
        </ActionLink>
        <ActionLink
          href={cvFile}
          icon={<FaDownload />}
          download={cvDownloadName}
          chevron={false}
        >
          {t.cv.download}
        </ActionLink>
      </div>
    </Section>
  );
}
