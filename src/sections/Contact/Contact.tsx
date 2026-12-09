import Section from "../../components/Section/Section.tsx";
import { aboutData } from "../../data/About.ts";
import { contactInfo } from "../../data/ContactInfo.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./Contact.module.css";

export default function Contact() {
  const { t } = useLanguage();

  const rows = [
    { label: t.contact.email, href: `mailto:${contactInfo.email}`, text: contactInfo.email },
    { label: t.contact.phone, href: `tel:${contactInfo.phone}`, text: contactInfo.phoneDisplay },
    { label: "linkedin", href: contactInfo.linkedin, text: contactInfo.linkedinDisplay, external: true },
    { label: "github", href: contactInfo.github, text: contactInfo.githubDisplay, external: true },
  ];

  return (
    <Section id="contact" label={t.sections.contact} className={styles.section}>
      <div className={styles.column}>
        <p className={styles.big}>
          {t.contact.question}
          <br />
          {/* turns the accent color on hover, like the project titles */}
          <a href={`mailto:${contactInfo.email}`}>{t.contact.cta}</a>
        </p>

        <ul className={styles.rows}>
          {rows.map((row) => (
            <li key={row.href}>
              <span className={styles.rowLabel}>{row.label}</span>
              <a
                className="link"
                href={row.href}
                target={row.external ? "_blank" : undefined}
                rel={row.external ? "noreferrer" : undefined}
              >
                {row.text}
              </a>
            </li>
          ))}
        </ul>

        <footer className={`mono ${styles.footer}`}>
          <span>
            © {new Date().getFullYear()} {aboutData.name}
          </span>
          <a className="link" href="#top">
            {t.backToTop} ↑
          </a>
        </footer>
      </div>
    </Section>
  );
}
