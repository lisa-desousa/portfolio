import { useState } from "react";
import styles from "./RoundToggle.module.css";

type RoundToggleProps = {
  // describes what a click does
  label: string;
  onClick: () => void;
  // the content (icon or text) shows what you switch TO
  children: React.ReactNode;
  // changes when the content changes, so that it spins in again
  contentKey: string;
};

export default function RoundToggle(props: RoundToggleProps) {
  // the animation only runs after a click, not when the page loads
  const [clicked, setClicked] = useState(false);

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={props.label}
      title={props.label}
      onClick={() => {
        setClicked(true);
        props.onClick();
      }}
    >
      <span
        key={props.contentKey}
        className={`${styles.content} ${clicked ? styles.spin : ""}`}
        aria-hidden="true"
      >
        {props.children}
      </span>
    </button>
  );
}
