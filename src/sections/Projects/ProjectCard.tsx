import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import ActionLink from "../../components/ActionLink/ActionLink.tsx";
import type { Project, ProjectLinkType } from "../../types/ProjectType";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import ImageCarousel from "./ImageCarousel.tsx";
import styles from "./ProjectCard.module.css";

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
      <p className={styles.description}>{text.description}</p>

      <div className={styles.links}>
        {props.links.map((link) => (
          <ActionLink
            key={link.url}
            href={link.url}
            icon={linkIcons[link.type]}
            newTab
          >
            {t.projectLinks[link.type]}
          </ActionLink>
        ))}
      </div>

      <ImageCarousel images={props.images} title={text.title} />
    </article>
  );
}
