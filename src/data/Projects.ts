import type { Project } from "../types/ProjectType";

// titel, beskrivning och länktext finns i data/locales (nyckel = id), eftersom de översätts
export const projects: Project[] = [
  {
    id: 1,
    link: {
      url: "https://www.cadestofastigheter.se/",
    },
    image: `${import.meta.env.BASE_URL}cadesto_mockup.webp`,
  },
  {
    id: 2,
    link: {
      url: "https://github.com/lisa-desousa/rick_and_morty_app",
    },
    image: `${import.meta.env.BASE_URL}rick_morty_mockup.webp`,
  },
  {
    id: 3,
    link: {
      url: "https://dog-app-thwi.vercel.app/",
    },
    image: `${import.meta.env.BASE_URL}dogapp_mockup.webp`,
  },
  {
    id: 4,
    link: {
      url: "https://github.com/lisa-desousa/f25d_backend_slutprojekt",
    },
    image: `${import.meta.env.BASE_URL}backend.webp`,
  },
];
