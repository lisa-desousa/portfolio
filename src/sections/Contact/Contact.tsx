import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";
import Section from "../../components/Section/Section.tsx";
import { contactInfo } from "../../data/ContactInfo.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./Contact.module.css";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <Section id="contact" title={t.sections.contact} className={styles.section}>
      <div className={styles.links}>
        <a href={`mailto:${contactInfo.email}`} className={styles.link}>
          <FaEnvelope />
          {t.contact.email}
        </a>
        <a href={`tel:${contactInfo.phone}`} className={styles.link}>
          <FaPhone />
          {t.contact.phone}
        </a>
        <a
          href={contactInfo.linkedin}
          target="_blank"
          rel="noreferrer"
          className={styles.link}
        >
          <FaLinkedin />
          LinkedIn
        </a>
        <a
          href={contactInfo.github}
          target="_blank"
          rel="noreferrer"
          className={styles.link}
        >
          <FaGithub />
          GitHub
        </a>
      </div>
    </Section>
  );
}
