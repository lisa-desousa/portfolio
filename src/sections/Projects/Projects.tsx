import Section from "../../components/Section/Section.tsx";
import { projects } from "../../data/Projects.ts";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import ProjectCard from "./ProjectCard.tsx";
import styles from "./ProjectCard.module.css";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <Section id="projects" label={t.sections.projects} title={t.projectsHeading}>
      <div className={styles.list}>
        {projects.map((project, i) => (
          <ProjectCard key={project.id} {...project} open={i === 0} />
        ))}
      </div>
    </Section>
  );
}
