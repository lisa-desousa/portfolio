import Background from "./components/Background/Background.tsx";
import Controls from "./components/Controls/Controls.tsx";
import LanguageProvider from "./i18n/LanguageProvider.tsx";
import Hero from "./sections/Hero/Hero.tsx";
import About from "./sections/About/About.tsx";
import Projects from "./sections/Projects/Projects.tsx";
import Contact from "./sections/Contact/Contact.tsx";

// att göra:
// rubrik klipps av längst upp + för mycket vertikal spacing på mobil + mer space mellan text och skärm till höger än vänster
// system-bar (batteri, klocka etc) har inte gradient background (mobil)
// språk-toggle (svenska default -> ska gå att byta till engelska)
// bättre styling på projektkort och grid (de ska alltid linea upp även när deras innehåll har olika höjd). kan va najs att kunna scrolla bland flera bilder i varje kort. att också visa 2-3 featured projects men med en 'visa alla'-knapp som expanderar sektionen. också kunna ha flera länkar på varje kort (repo, sidan, etc)
// cv sektion -> visa och kunna ladda ner som pdf.
// mer intressanta scroll animationer, mer som ett flöde där användaren guidas igenom 
// större page gutter på desktop
// skojjig ladd-animation
function App() {
  return (
    <LanguageProvider>
      <Background />
      <Controls />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </LanguageProvider>
  );
}

export default App;
