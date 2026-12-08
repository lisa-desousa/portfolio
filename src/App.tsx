import Background from "./components/Background/Background.tsx";
import Controls from "./components/Controls/Controls.tsx";
import Intro from "./components/Intro/Intro.tsx";
import LanguageProvider from "./i18n/LanguageProvider.tsx";
import Hero from "./sections/Hero/Hero.tsx";
import About from "./sections/About/About.tsx";
import Projects from "./sections/Projects/Projects.tsx";
import Contact from "./sections/Contact/Contact.tsx";

// TODO:
// when clicking show more/less in project section the new row should animate out/in like a drawer
// remove hover effects on mobile clicks
// update text, images and projects
// download button on mobile doesnt download, only opens pdf
// is margin above hero text really the same size as below it (on mobile?). seems smaller
// remove gh-pages branch local and remote (safe?)
// footer needed?
// make sure readme is updated

function App() {
  return (
    <LanguageProvider>
      <Background />
      <Intro />
      {/* outside #page: the transform on #page during the intro would otherwise move
          the fixed buttons, making them jump when the animation ends */}
      <Controls />
      <div id="page">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </div>
    </LanguageProvider>
  );
}

export default App;
