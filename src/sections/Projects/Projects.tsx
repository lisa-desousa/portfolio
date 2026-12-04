import Section from "../../components/Section/Section.tsx";
import { projects } from "../../data/Projects.ts";
import ProjectCard from "./ProjectCard.tsx";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <Section id="projects" title="Projekt">
      <div className={styles.grid}>
        {projects.map((project, i) => (
          <div key={project.id} style={{ "--i": i } as React.CSSProperties}>
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </Section>
  );
}
