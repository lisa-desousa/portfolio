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
  // knappen behövs bara om det finns projekt som inte är utvalda
  const hasMore = featured.length < projects.length;
  const visible = showAll || !hasMore ? projects : featured;

  return (
    <Section id="projects" title={t.sections.projects}>
      {/* collapsed: på mindre skärmar döljs det tredje utvalda projektet med CSS */}
      <div
        id="project-grid"
        className={`${styles.grid} ${showAll || !hasMore ? "" : styles.collapsed}`}
      >
        {visible.map((project, i) => (
          <div key={project.id} style={{ "--i": i } as React.CSSProperties}>
            <ProjectCard {...project} />
          </div>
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
