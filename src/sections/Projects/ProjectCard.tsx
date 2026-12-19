import type { Project } from "../../types/ProjectType";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = Project & {
  // whether the row starts open
  open?: boolean;
};

// A row that opens and closes (<details>, so it works with the keyboard and without JavaScript).
// Closed: title and tags. Open: description, links and screenshots too.
export default function ProjectCard(props: ProjectCardProps) {
  const { t } = useLanguage();
  const text = t.projects[props.id];
  const tags = [t.projectKinds[props.kind], ...props.tech].join(" · ");
  const firstLink = props.links[0]?.url;
  const alt = t.projectImageAlt(text.title);

  return (
    // the shared name makes the rows an accordion: opening one closes the one already open
    <details className={styles.row} name="projects" open={props.open}>
      <summary className={styles.summary}>
        <h3 className={styles.title}>{text.title}</h3>
        <span className={`mono ${styles.tags}`}>{tags}</span>
        <span className={styles.plus} aria-hidden="true" />
      </summary>

      <div className={`grid-12 ${styles.body}`}>
        <div className={styles.text}>
          <p>{text.description}</p>
          {/* on a phone the tags in the summary are hidden, so they are shown here */}
          <p className={`mono ${styles.tagsBelow}`}>{tags}</p>
          <div className={styles.links}>
            {props.links.map((link) => (
              <a
                key={link.url}
                className={`link mono ${styles.link}`}
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                {t.projectLinks[link.type]} →
              </a>
            ))}
          </div>
        </div>

        {props.images.length > 0 && (
          <div className={styles.pictures}>
            {props.images.map((src, i) => (
              <a
                key={src}
                className="frame"
                href={firstLink}
                target="_blank"
                rel="noreferrer"
                // the link text above already goes there; this keeps screen readers from hearing it twice
                tabIndex={-1}
              >
                <img
                  src={src}
                  alt={props.images.length > 1 ? `${alt} (${i + 1}/${props.images.length})` : alt}
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        )}
      </div>
    </details>
  );
}
