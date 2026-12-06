import { FaChevronRight } from "react-icons/fa";
import styles from "./ActionLink.module.css";

type ActionLinkProps = {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  newTab?: boolean;
  // downloads the file under this name instead of opening it
  download?: string;
  // the arrow that slides in on hover, shown unless set to false
  chevron?: boolean;
};

export default function ActionLink(props: ActionLinkProps) {
  return (
    <a
      href={props.href}
      className={styles.link}
      target={props.newTab ? "_blank" : undefined}
      rel={props.newTab ? "noreferrer" : undefined}
      download={props.download}
    >
      {props.icon}
      <span>{props.children}</span>
      {props.chevron !== false && <FaChevronRight className={styles.chevron} />}
    </a>
  );
}
