import { useState } from "react";
import Section from "../../components/Section/Section.tsx";
import { projects } from "../../data/Projects.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import ProjectCard from "./ProjectCard.tsx";
import styles from "./Projects.module.css";

export default function Projects() {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const featured = projects.filter((p) => p.featured);
  const hasMore = featured.length < projects.length;
  const visible = showAll || !hasMore ? projects : featured;

  // the cards animate one by one, so the section itself doesn't
  return (
    <Section id="projects" title={t.sections.projects} animate={false}>
      {/* collapsed: on smaller screens the third featured project is hidden with CSS */}
      <div
        id="project-grid"
        className={`${styles.grid} ${showAll || !hasMore ? "" : styles.collapsed}`}
      >
        {visible.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          className={styles.showAll}
          aria-expanded={showAll}
          aria-controls="project-grid"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? t.showFewerProjects : t.showAllProjects(projects.length)}
        </button>
      )}
    </Section>
  );
}
