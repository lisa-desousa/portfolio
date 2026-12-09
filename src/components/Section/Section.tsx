import styles from "./Section.module.css";

type SectionProps = {
  id: string;
  // small monospace label above the heading, shown as a path: "about" -> "~/about"
  label?: string;
  title?: string;
  className?: string;
  children: React.ReactNode;
};

export default function Section(props: SectionProps) {
  return (
    <section id={props.id} className={`${styles.section} ${props.className ?? ""}`}>
      <div className="wrap">
        {props.label && (
          <p className={`mono ${styles.label}`}>
            <span className="tilde">~/</span>
            {props.label.replaceAll(" ", "-")}
          </p>
        )}
        {props.title && <h2>{props.title}</h2>}
        {props.children}
      </div>
    </section>
  );
}
