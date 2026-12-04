import { useEffect, useState } from "react";
import { themes } from "../../data/Themes.ts";
import styles from "./ThemeToggle.module.css";

// sparat val används bara om temat fortfarande finns, annars standardtemat
function getInitialTheme() {
  const saved = localStorage.getItem("theme");
  return themes.find((t) => t.id === saved)?.id ?? themes[0].id;
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  // sätter temat på <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // sparas bara när besökaren själv väljer, så att ett ändrat standardtema slår igenom
  function selectTheme(id: string) {
    setTheme(id);
    localStorage.setItem("theme", id);
  }

  return (
    <div className={styles.toggle}>
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          // data-theme ger knappen temats färger från tokens.css
          data-theme={t.id}
          className={`${styles.swatch} ${t.id === theme ? styles.active : ""}`}
          title={t.label}
          aria-label={t.label}
          aria-pressed={t.id === theme}
          onClick={() => selectTheme(t.id)}
        />
      ))}
    </div>
  );
}
