import { useEffect, useState } from "react";
import LanguageToggle from "../LanguageToggle/LanguageToggle.tsx";
import ThemeToggle from "../ThemeToggle/ThemeToggle.tsx";
import styles from "./Controls.module.css";

// pixels to scroll before the buttons hide/show, so that small jitters don't count
const SCROLL_THRESHOLD = 10;

export default function Controls() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    function onScroll() {
      // Math.max: on iPhone scrollY can go negative when the page bounces at the top
      const y = Math.max(window.scrollY, 0);
      if (Math.abs(y - lastY) < SCROLL_THRESHOLD) return;

      // at the top of the page the buttons are always visible
      setHidden(y > lastY && y > SCROLL_THRESHOLD);
      lastY = y;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      // id is used by the intro (components/Intro)
      id="controls"
      className={`${styles.controls} ${hidden ? styles.hidden : ""}`}
      // tabbing to a button while they are hidden shows them again
      onFocus={() => setHidden(false)}
    >
      <LanguageToggle />
      <ThemeToggle />
    </div>
  );
}
