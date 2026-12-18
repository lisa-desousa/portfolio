import Header from "./components/Header/Header.tsx";
import Intro from "./components/Intro/Intro.tsx";
import LanguageProvider from "./i18n/LanguageProvider.tsx";
import Hero from "./sections/Hero/Hero.tsx";
import About from "./sections/About/About.tsx";
import Projects from "./sections/Projects/Projects.tsx";
import Contact from "./sections/Contact/Contact.tsx";


// GÅ IGENOM ALL COPY
// EDIT PROFILE ON GITHUB
// 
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
