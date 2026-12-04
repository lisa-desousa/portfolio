import Section from "../../components/Section/Section.tsx";
import { aboutData } from "../../data/About.ts";
import styles from "./About.module.css";

export default function About() {
  return (
    <Section id="about" title={aboutData.name} className={styles.section}>
      <p>{aboutData.description}</p>
    </Section>
  );
}
