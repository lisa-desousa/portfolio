import type { Translations } from "../../types/TranslationsType";

export const sv: Translations = {
  switchLanguage: "Byt språk till engelska",
  theme: {
    toDark: "Byt till mörkt tema",
    toLight: "Byt till ljust tema",
  },
  sections: {
    projects: "Projekt",
    contact: "Kontakt",
  },
  about: {
    description:
      "Frontendutvecklare med fokus på JavaScript-ekosystemet. Erfarenhet av att självständigt driva projekt från idé till lansering; från design i Figma och systemarkitektur till utveckling i React/Next.js, deployment och SEO-optimering. Har även erfarenhet av modern e-handelsutveckling med headless commerce, CMS-lösningar och integrationer mot externa system. Min tvärvetenskapliga akademiska bakgrund ger mig dessutom en särskilt god förståelse för UX, interaktionsdesign och användarbeteenden.",
  },
  projects: {
    1: {
      title: "Cadesto Fastigheter",
      description:
        "Cadesto är ett fastighetsbolag som fokuserar på att erbjuda moderna och hållbara bostäder. Webbplatsen är designad och byggd från grunden utifrån företagets kravspec med teknologier såsom Next.js, Tailwind och Sanity.",
    },
    2: {
      title: "Rick & Morty App",
      description:
        "En mobilapp byggd med React Native, Expo Router och TypeScript. Appen låter användare bläddra bland karaktärer från serien Rick & Morty, se detaljer, spara favoriter och söka/filtera karaktärer.",
    },
    3: {
      title: "DogApp",
      description:
        "DogApp är en fullstack-applikation byggd med bl.a. React, Express och MySQL. Applikationen gjordes som ett grupparbete med syfte att utveckla samarbetsförmåga och agil metodik.",
    },
    4: {
      title: "Backend med Express",
      description:
        "Databasdesign och backend-utveckling med Express och MySQL. Projektet utgick från kunskapsdomänen 'Biograf' och syftade till att skapa ett REST-API som hanterar data relaterat till filmer, salonger och visningar.",
    },
    5: {
      title: "Produktbildsmodal",
      description:
        "En modal för desktop på en e-handelssajt som visar produktbilder i större format. Klickar man på bilden zoomas den in, och det inzoomade området följer muspekaren så att användaren kan se produktens detaljer på nära håll. Byggd med React, TypeScript och CSS under en praktik.",
    },
    6: {
      title: "Jämför produkter",
      description:
        "En funktion på en e-handelssajt som låter användaren välja upp till fyra produkter och jämföra dem sida vid sida. Valda produkter samlas i en sticky bar, och jämförelsemodalen visar pris, lagerstatus och specifikationer, med en toggle för att visa endast skillnader. Byggd under en praktik med React, TypeScript, CSS och Framer Motion.",
    },
  },
  projectLinks: {
    site: "Besök sidan",
    repo: "GitHub-repo",
  },
  projectImageAlt: (title) => `Skärmbild av ${title}`,
  carousel: {
    label: (title) => `Bilder från ${title}`,
    previous: "Föregående bild",
    next: "Nästa bild",
    goTo: (n) => `Visa bild ${n}`,
    noImage: "Ingen bild tillgänglig",
  },
  showAllProjects: (count) => `Visa alla projekt (${count})`,
  showFewerProjects: "Visa färre projekt",
  cv: {
    view: "Visa CV",
    download: "Ladda ner CV",
  },
  contact: {
    email: "E-post",
    phone: "Mobil",
  },
};
