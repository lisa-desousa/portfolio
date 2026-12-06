import { useEffect } from "react";
import "./Intro.css";

const PAUSE = 400; // ms between the title being written and the slide
const SLIDE_DURATION = 900; // ms
// ms to wait for hero-write (1.4s in Intro.css) before sliding anyway, so the page is never left hidden
const WRITE_TIMEOUT = 3000;

/* Intro animation, once per session (index.html decides and sets data-intro on <html>).
   1. The page is moved down so the hero title sits in the middle of the screen. The rest is hidden.
   2. The title is revealed line by line (CSS mask, see Intro.css).
   3. The page slides up into place, as if scrolled there, and the rest of the content fades in.
   The real title and page are animated, so nothing has to be swapped out at the end. */
export default function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.intro) return;

    const page = document.getElementById("page");
    const hero = document.getElementById("hero-title");
    const controls = document.getElementById("controls");

    // done: the intro has finished, or the effect was cleaned up (React StrictMode runs it twice
    // in development). Either way this run must not do anything more.
    let done = false;
    let pauseTimer: number | undefined;
    let writeTimer: number | undefined;
    const animations: Animation[] = [];

    function finish() {
      if (done) return;
      done = true;
      if (page) page.style.transform = "";
      delete root.dataset.intro;
      try {
        sessionStorage.setItem("introSeen", "1");
      } catch {
        // storage blocked or full: the intro may play again on the next visit
      }
      restartScrollAnimations();
    }

    // Safari includes the page's transform when it measures where the scroll animations start/end
    // (WebKit bug 285990) and doesn't measure again when it is removed, so the cards animated in the
    // wrong place after the intro. Restarting them once the page is in place makes them measure
    // correctly. Not visible.
    function restartScrollAnimations() {
      const elements = new Set<HTMLElement>();
      document.getAnimations().forEach((a) => {
        const target = (a.effect as KeyframeEffect | null)?.target;
        if (
          a instanceof CSSAnimation &&
          // CSS Modules adds a hash to the name
          /focus-(in|out)/.test(a.animationName) &&
          target instanceof HTMLElement
        ) {
          elements.add(target);
        }
      });
      elements.forEach((el) => (el.style.animation = "none"));
      void document.body.offsetHeight; // forces a style recalculation while the animations are off
      elements.forEach((el) => (el.style.animation = ""));
    }

    if (!page || !hero) {
      finish();
      return;
    }

    let offset = 0;

    // 3. slide into place
    const slide = () => {
      if (done || root.dataset.intro !== "writing") return;
      clearTimeout(pauseTimer);
      clearTimeout(writeTimer);
      root.dataset.intro = "sliding";
      page.style.transform = "";
      const timing = {
        duration: SLIDE_DURATION,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      };

      animations.push(
        page.animate(
          [{ transform: `translateY(${offset}px)` }, { transform: "none" }],
          timing,
        ),
      );
      // Everything except the hero fades in while the page slides, so it doesn't appear abruptly.
      // filter: opacity() rather than opacity, because the scroll animations already drive opacity;
      // the two multiply instead of one taking over and jumping at the end.
      const rest = [...page.children].filter((el) => el.id !== "hero");
      if (controls) rest.push(controls);
      const surfaces = rest
        .flatMap((el) => [el, ...el.querySelectorAll("*")])
        .filter(hasBackdropFilter);
      rest
        .flatMap((el) => fadeTargets(el, surfaces))
        .forEach((el) =>
          animations.push(
            el.animate([{ filter: "opacity(0)" }, { filter: "opacity(1)" }], timing),
          ),
        );

      animations[0].finished.then(finish, () => {});
    };

    const onWritten = (e: AnimationEvent) => {
      if (e.animationName !== "hero-write") return;
      clearTimeout(writeTimer);
      pauseTimer = window.setTimeout(slide, PAUSE);
    };
    hero.addEventListener("animationend", onWritten);

    // measurements are only correct once the fonts have loaded
    document.fonts.ready.then(() => {
      if (done) return;
      // The safety net in index.html has already shown the page (the fonts took too long):
      // starting the intro now would make the page jump and hide again
      if (!root.dataset.intro) {
        finish();
        return;
      }

      // 1. move the page so the title sits in the middle of the screen
      const rect = hero.getBoundingClientRect();
      offset = (window.innerHeight - rect.height) / 2 - rect.top;
      page.style.transform = `translateY(${offset}px)`;

      // 2. write the title; onWritten takes over when it's done
      root.dataset.intro = "writing";
      writeTimer = window.setTimeout(slide, WRITE_TIMEOUT);
    });

    // resets, so that a new run of the effect starts from the beginning
    return () => {
      const running = !done;
      done = true;
      hero.removeEventListener("animationend", onWritten);
      clearTimeout(pauseTimer);
      clearTimeout(writeTimer);
      animations.forEach((a) => a.cancel());
      if (running) {
        page.style.transform = "";
        root.dataset.intro = "waiting";
      }
    };
  }, []);

  return null;
}

function hasBackdropFilter(el: Element) {
  const value = getComputedStyle(el).backdropFilter;
  return Boolean(value) && value !== "none";
}

// A filter on an ancestor of a backdrop-filter element cuts it off from the background behind it,
// so the blur on the surfaces would disappear during the fade. Containers holding surfaces are
// therefore not faded themselves; their children are, down to the surfaces themselves (a filter on
// the surface's own element keeps the blur).
function fadeTargets(el: Element, surfaces: Element[]): Element[] {
  if (surfaces.includes(el) || !surfaces.some((s) => el.contains(s))) {
    return [el];
  }
  return [...el.children].flatMap((child) => fadeTargets(child, surfaces));
}
