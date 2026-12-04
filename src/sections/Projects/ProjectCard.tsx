import type { Project } from "../../types/ProjectType";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./ProjectCard.module.css";
import { FaChevronRight } from "react-icons/fa";

export default function ProjectCard(props: Project) {
  const { t } = useLanguage();
  const text = t.projects[props.id];

  return (
    <div className={styles.card}>
      <h3>{text.title}</h3>
      <p>{text.description}</p>

      {/* map här? man kanske vill ha länk till deploy + repo */}

      <a href={props.link.url} target="_blank" className={styles.link}>
        <span>{text.linkText}</span>
        <FaChevronRight className={styles.icon} />
      </a>

      {/* object-fill här */}
      <div className={styles.imageContainer}>
        <img
          className={styles.image}
          src={props.image}
          alt={t.projectImageAlt(text.title)}
          width={300}
          height={300}
        ></img>
      </div>
    </div>
  );
}
