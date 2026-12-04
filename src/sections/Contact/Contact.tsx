import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";
import Section from "../../components/Section/Section.tsx";
import { contactInfo } from "../../data/ContactInfo.ts";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <Section id="contact" title="Kontakt" className={styles.section}>
      <div className={styles.links}>
        <a href={`mailto:${contactInfo.email}`} className={styles.link}>
          <FaEnvelope />
          Email
        </a>
        <a href={`tel:${contactInfo.phone}`} className={styles.link}>
          <FaPhone />
          Mobil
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
