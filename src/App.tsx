import Header from "./components/Header/Header.tsx";
import Intro from "./components/Intro/Intro.tsx";
import LanguageProvider from "./i18n/LanguageProvider.tsx";
import Hero from "./sections/Hero/Hero.tsx";
import About from "./sections/About/About.tsx";
import Projects from "./sections/Projects/Projects.tsx";
import Contact from "./sections/Contact/Contact.tsx";

// TODO:
// go through all hover and click effects -> mobile vs desktop. (changing color/underline/both/other? different types need a clear hierarchy.)
// project images on ipad-screensize: stack instead of next to each other? when more than 1 image they are very small
// download button on mobile doesn't download, only opens pdf
// frontend developer is the term to be used in both english and swedish
// section padding on < 1024px is too large (also there is a strange gap under the footer)
// animating the project card opening and closing like a drawer/accordion.
// animating the plus sign differently: vertical line should shrink in height mirroring the drawer going in and out.
// scrolling with nav bar links/back to top button needs to be smooth, not instant
// remove gh-pages branch local and remote (safe?)

function App() {
  return (
    <LanguageProvider>
      <Intro />
      <Header />
      {/* id is used by the skip link and the intro; tabIndex lets the skip link move focus here */}
      <main id="page" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </LanguageProvider>
  );
}

export default App;
