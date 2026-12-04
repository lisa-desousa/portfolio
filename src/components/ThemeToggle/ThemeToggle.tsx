import { useEffect, useState } from "react";
import { themes } from "../../data/Themes.ts";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") ?? themes[0].id,
  );

  // sätter temat på <html> och sparar valet till nästa besök
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className={styles.toggle}>
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`${styles.swatch} ${t.id === theme ? styles.active : ""}`}
          style={{ backgroundImage: t.swatch }}
          title={t.label}
          aria-label={t.label}
          aria-pressed={t.id === theme}
          onClick={() => setTheme(t.id)}
        />
      ))}
    </div>
  );
}
