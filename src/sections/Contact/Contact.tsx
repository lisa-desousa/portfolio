import Section from "../../components/Section/Section.tsx";
import { contactInfo, fullName, handle } from "../../data/Profile.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./Contact.module.css";

const mailto = `mailto:${contactInfo.email}`;

export default function Contact() {
  const { t } = useLanguage();

  const rows = [
    { label: t.contact.email, href: mailto, text: contactInfo.email },
    {
      label: t.contact.phone,
      href: `tel:${contactInfo.phone.replaceAll(" ", "")}`,
      text: contactInfo.phone,
    },
    { label: "linkedin", href: contactInfo.linkedin, text: `in/${handle}`, external: true },
    { label: "github", href: contactInfo.github, text: handle, external: true },
  ];

  return (
    <Section id="contact" label={t.sections.contact} className={styles.section}>
      <p className={styles.big}>
        {t.contact.question}
        <br />
        <a className="link" href={mailto}>
          {t.contact.cta}
        </a>
      </p>

      <ul className={`mono-lg ${styles.rows}`}>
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
          © {new Date().getFullYear()} {fullName}
        </span>
        <a className="link" href="#top">
          {t.backToTop} ↑
        </a>
      </footer>
    </Section>
  );
}
