import { FaChevronRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import type { Project, ProjectLinkType } from "../../types/ProjectType";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import ImageCarousel from "./ImageCarousel.tsx";
import styles from "./ProjectCard.module.css";

// ikon för varje sorts länk
const linkIcons: Record<ProjectLinkType, React.ReactNode> = {
  site: <FaExternalLinkAlt />,
  repo: <FaGithub />,
};

export default function ProjectCard(props: Project) {
  const { t } = useLanguage();
  const text = t.projects[props.id];

  return (
    <article className={styles.card}>
      <h3>{text.title}</h3>
      {/* beskrivningen tar upp den lediga höjden, så att länkar och bilder
          hamnar på samma höjd i alla kort på samma rad */}
      <p className={styles.description}>{text.description}</p>

      <div className={styles.links}>
        {props.links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            {linkIcons[link.type]}
            <span>{t.projectLinks[link.type]}</span>
            <FaChevronRight className={styles.chevron} />
          </a>
        ))}
      </div>

      <ImageCarousel images={props.images} title={text.title} />
    </article>
  );
}
