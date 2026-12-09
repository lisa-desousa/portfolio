import { useEffect } from "react";
import "./Intro.css";

// ms to wait for the fonts before playing anyway, so the page is never left hidden
const FONT_TIMEOUT = 3000;

/* Intro animation, once per session (index.html decides and sets data-intro on <html>).
   A terminal prompt types "whoami", the name answers, then the rest of the page comes in.
   All the animation is in Intro.css; this only starts it once the fonts are ready (the typing is
   measured in characters of the monospace font) and ends it when the header has come in. */
export default function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.getElementById("site-header");
    if (!root.dataset.intro || !header) return;

    // done: the intro has finished, or the effect was cleaned up (React StrictMode runs it twice
    // in development). Either way this run must not do anything more.
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      delete root.dataset.intro;
      try {
        sessionStorage.setItem("introSeen", "1");
      } catch {
        // storage blocked or full: the intro may play again on the next visit
      }
    };

    const play = () => {
      if (done) return;
      // The safety net in index.html has already shown the page (the fonts took too long):
      // starting the intro now would hide the page again
      if (!root.dataset.intro) {
        finish();
        return;
      }
      root.dataset.intro = "playing";
      header.addEventListener("animationend", finish, { once: true });
    };

    const fontTimer = window.setTimeout(play, FONT_TIMEOUT);
    document.fonts.ready.then(() => {
      clearTimeout(fontTimer);
      play();
    });

    // resets, so that a new run of the effect starts from the beginning
    return () => {
      const running = !done;
      done = true;
      clearTimeout(fontTimer);
      header.removeEventListener("animationend", finish);
      if (running) root.dataset.intro = "waiting";
    };
  }, []);

  return null;
}
