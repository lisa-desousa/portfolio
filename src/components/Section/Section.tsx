import styles from "./Section.module.css";

type SectionProps = {
  id: string;
  title?: string;
  className?: string;
  // scroll animation for the whole section, on unless set to false.
  // Turned off where the content animates piece by piece, e.g. the project cards.
  animate?: boolean;
  children: React.ReactNode;
};

export default function Section(props: SectionProps) {
  return (
    <section
      id={props.id}
      className={`${styles.section} ${props.animate !== false ? styles.animated : ""} ${props.className ?? ""}`}
    >
      {props.title && <h2>{props.title}</h2>}
      {props.children}
    </section>
  );
}
