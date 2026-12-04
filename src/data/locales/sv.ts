import type { Translations } from "../../types/TranslationsType";

export const sv: Translations = {
  switchLanguage: "Byt språk till engelska",
  sections: {
    projects: "Projekt",
    contact: "Kontakt",
  },
  about: {
    description:
      "Webbutvecklarstudent med fokus på modern frontendutveckling och JavaScript-ekosystemet. Jag har erfarenhet av att självständigt driva projekt från idé till lansering - från design i Figma till systemstruktur, utveckling i React/Next.js och deployment med SEO-optimering. Utöver detta har jag en tvärvetenskaplig akademisk bakgrund som ger mig särskilt stark förståelse för UX, interaktionsdesign och användarbeteenden.",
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
  contact: {
    email: "E-post",
    phone: "Mobil",
  },
};
