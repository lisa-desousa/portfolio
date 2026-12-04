import styles from "./Section.module.css";

type SectionProps = {
  id: string;
  title?: string;
  className?: string;
  children: React.ReactNode;
};

export default function Section(props: SectionProps) {
  return (
    <section
      id={props.id}
      className={`${styles.section} ${props.className ?? ""}`}
    >
      {props.title && <h2>{props.title}</h2>}
      {props.children}
    </section>
  );
}
