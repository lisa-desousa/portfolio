import Section from "../../components/Section/Section.tsx";
import { contactInfo } from "../../data/ContactInfo.ts";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <Section id="contact" title="Kontakt" className={styles.section}>
      <p>Email: {contactInfo.email}</p>
      <p>Mobil: {contactInfo.phone}</p>
      <a href={contactInfo.linkedin}>LinkedIn</a>
      <a href={contactInfo.github}>GitHub</a>
    </Section>
  );
}
