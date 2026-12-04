import Section from "../../components/Section/Section.tsx";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <Section id="hero" className={styles.container}>
      {/* en rubrik på två rader; mellanslaget gör att skärmläsare läser "front end developer" */}
      <h1 className={styles.title}>
        <span>front end</span>{" "}
        <span className={styles.lower}>developer</span>
      </h1>
    </Section>
  );
}
