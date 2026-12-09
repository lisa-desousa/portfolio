import type { Translations } from "../../types/TranslationsType";

export const sv: Translations = {
  skipLink: "Hoppa till innehållet",
  language: "Språk",
  switchLanguage: "Byt språk till engelska",
  theme: {
    toDark: "Byt till mörkt tema",
    toLight: "Byt till ljust tema",
  },
  sections: {
    about: "om mig",
    projects: "projekt",
    contact: "kontakt",
  },
  hero: {
    // \u00AD is a soft hyphen, so the long word can break as "frontend-/utvecklare" when it doesn't fit
    role: "frontend\u00ADutvecklare",
    leadStrong: "React och Next.js, från Figma till lansering.",
    leadRest: "Webbplatser och e-handel med headless commerce, CMS och SEO.",
    seeProjects: "se mina projekt",
    imageAlt: "Skärmbild av funktionen jämför produkter",
  },
  about: {
    heading: "Jag gillar att driva ett projekt hela vägen, från första skissen till sökresultatet.",
    intro:
      "Frontendutvecklare med fokus på JavaScript-ekosystemet. Erfarenhet av att självständigt driva projekt från idé till lansering; från design i Figma och systemarkitektur till utveckling i React/Next.js, deployment och SEO-optimering.",
    ecommerce:
      "Har även erfarenhet av modern e-handelsutveckling med headless commerce, CMS-lösningar och integrationer mot externa system.",
    ux: "Min tvärvetenskapliga akademiska bakgrund ger mig dessutom en särskilt god förståelse för UX, interaktionsdesign och användarbeteenden.",
  },
  stack: {
    frontend: "frontend",
    language: "språk",
    styling: "styling",
    content: "innehåll",
    backend: "backend",
    mobile: "mobil",
    design: "design",
  },
  projectsHeading: "Utvalda projekt",
  projects: {
    "compare-products": {
      title: "Jämför produkter",
      description:
        "En funktion på en e-handelssajt som låter användaren välja upp till fyra produkter och jämföra dem sida vid sida. Valda produkter samlas i en sticky bar, och jämförelsemodalen visar pris, lagerstatus och specifikationer, med en toggle för att visa endast skillnader. Byggd under en praktik med React, TypeScript, CSS och Framer Motion.",
    },
    cadesto: {
      title: "Cadesto Fastigheter",
      description:
        "Cadesto är ett fastighetsbolag som fokuserar på att erbjuda moderna och hållbara bostäder. Webbplatsen är designad och byggd från grunden utifrån företagets kravspec med teknologier såsom Next.js, Tailwind och Sanity.",
    },
    "dog-app": {
      title: "DogApp",
      description:
        "DogApp är en fullstack-applikation byggd med bl.a. React, Express och MySQL. Applikationen gjordes som ett grupparbete med syfte att utveckla samarbetsförmåga och agil metodik.",
    },
    "rick-and-morty": {
      title: "Rick & Morty App",
      description:
        "En mobilapp byggd med React Native, Expo Router och TypeScript. Appen låter användare bläddra bland karaktärer från serien Rick & Morty, se detaljer, spara favoriter och söka/filtera karaktärer.",
    },
    "image-modal": {
      title: "Produktbildsmodal",
      description:
        "En modal för desktop på en e-handelssajt som visar produktbilder i större format. Klickar man på bilden zoomas den in, och det inzoomade området följer muspekaren så att användaren kan se produktens detaljer på nära håll. Byggd med React, TypeScript och CSS under en praktik.",
    },
    "cinema-backend": {
      title: "Backend med Express",
      description:
        "Databasdesign och backend-utveckling med Express och MySQL. Projektet utgick från kunskapsdomänen 'Biograf' och syftade till att skapa ett REST-API som hanterar data relaterat till filmer, salonger och visningar.",
    },
  },
  projectKinds: {
    internship: "praktik",
    client: "kund",
    group: "grupprojekt",
    mobile: "mobil",
    backend: "backend",
  },
  projectLinks: {
    site: "besök sidan",
    repo: "github-repo",
  },
  projectImageAlt: (title) => `Skärmbild av ${title}`,
  cv: {
    view: "visa cv",
    download: "ladda ner cv",
  },
  contact: {
    question: "Behöver du en frontend\u00ADutvecklare?",
    cta: "Skicka ett mejl.",
    email: "e-post",
    phone: "mobil",
  },
  backToTop: "till toppen",
};
