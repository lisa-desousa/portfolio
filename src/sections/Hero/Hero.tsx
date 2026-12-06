import Section from "../../components/Section/Section.tsx";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <Section id="hero" className={styles.container}>
      {/* the space makes screen readers read "frontend developer" as two words */}
      {/* id is used by the intro (components/Intro) */}
      <h1 id="hero-title" className={styles.title}>
        <span>frontend</span>{" "}
        <span className={styles.lower}>developer</span>
      </h1>
    </Section>
  );
}
