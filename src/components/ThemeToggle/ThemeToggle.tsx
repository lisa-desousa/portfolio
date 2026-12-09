import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useLanguage } from "../../i18n/LanguageContext.ts";
import { isTheme, type Theme } from "../../types/ThemeType";
import { loadSetting, saveSetting } from "../../utils/storage.ts";
import styles from "./ThemeToggle.module.css";

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

export default function ThemeToggle() {
  const { t } = useLanguage();
  // index.html sets the initial theme before the page is drawn, to avoid a flash
  const [theme, setTheme] = useState<Theme>(() => {
    const initial = document.documentElement.dataset.theme;
    if (isTheme(initial)) return initial;
    return darkQuery.matches ? "dark" : "light";
  });
  // the icon only turns after a click, not when the page loads
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Without a saved choice the page follows the device, also if it changes while the page is open.
  // Themes saved by older versions of the site (peach, sage, plum) don't count as a choice.
  useEffect(() => {
    function onChange(e: MediaQueryListEvent) {
      if (!isTheme(loadSetting("theme"))) setTheme(e.matches ? "dark" : "light");
    }
    if (typeof darkQuery.addEventListener === "function") {
      darkQuery.addEventListener("change", onChange);
      return () => darkQuery.removeEventListener("change", onChange);
    }
    // Safari before 14 only has the older addListener
    darkQuery.addListener(onChange);
    return () => darkQuery.removeListener(onChange);
  }, []);

  const next: Theme = theme === "light" ? "dark" : "light";
  const label = next === "dark" ? t.theme.toDark : t.theme.toLight;

  // only saved when the visitor chooses, so the page otherwise keeps following the device
  function toggle() {
    setClicked(true);
    setTheme(next);
    saveSetting("theme", next);
  }

  // the icon shows the theme you switch TO
  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <span key={next} className={clicked ? styles.spin : undefined} aria-hidden="true">
        {next === "dark" ? <FaMoon /> : <FaSun />}
      </span>
    </button>
  );
}
