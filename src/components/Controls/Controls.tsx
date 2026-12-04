import { useEffect, useState } from "react";
import LanguageToggle from "../LanguageToggle/LanguageToggle.tsx";
import ThemeToggle from "../ThemeToggle/ThemeToggle.tsx";
import styles from "./Controls.module.css";

// så många pixlar måste man scrolla innan knapparna göms/visas, så att små ryck inte räknas
const SCROLL_THRESHOLD = 10;

export default function Controls() {
  const [hidden, setHidden] = useState(false);

  // göms vid scroll nedåt, visas vid scroll uppåt
  useEffect(() => {
    let lastY = window.scrollY;

    function onScroll() {
      // Math.max: på iPhone kan scrollY bli negativ när sidan studsar längst upp
      const y = Math.max(window.scrollY, 0);
      if (Math.abs(y - lastY) < SCROLL_THRESHOLD) return;

      // längst upp på sidan syns knapparna alltid
      setHidden(y > lastY && y > SCROLL_THRESHOLD);
      lastY = y;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`${styles.controls} ${hidden ? styles.hidden : ""}`}
      // tabbar man till en knapp när de är gömda visas de igen
      onFocus={() => setHidden(false)}
    >
      <LanguageToggle />
      <ThemeToggle />
    </div>
  );
}
