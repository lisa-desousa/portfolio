import Background from "./components/Background/Background.tsx";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle.tsx";
import Hero from "./sections/Hero/Hero.tsx";
import About from "./sections/About/About.tsx";
import Projects from "./sections/Projects/Projects.tsx";
import Contact from "./sections/Contact/Contact.tsx";

//Vilka delar vill jag ha med?
//Struktur: en sida, navbar scrollar ner till de olika sektionerna. Lite snygga scroll-animationer. Diskreta hover-animationer.

//1. Hero-sektion med namn, bild och kort beskrivning

//2. Projekt-sektion med bild + kort beskrivning av utvalda projekt och länkar till dem!

//3. Kontaktinfo

//4. CV? Arbetserfarenheter? Mer text kring mig? Prio 2.

//Ny sektion: skapa en mapp i sections/ som använder <Section>, och lägg till den här nedan.
function App() {
  return (
    <>
      <Background />
      <ThemeToggle />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
