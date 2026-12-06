import type { Project } from "../types/ProjectType";

const img = (file: string) => `${import.meta.env.BASE_URL}${file}`;

// title, description and link texts are in data/locales (keyed by id), since they are translated
export const projects: Project[] = [
  {
    id: 1,
    featured: true,
    images: [img("cadesto_mockup.webp"), img("cadesto_mockup_2device.webp")],
    links: [{ type: "site", url: "https://www.cadestofastigheter.se/" }],
  },
  {
    id: 2,
    featured: true,
    images: [img("rick_morty_mockup.webp")],
    links: [
      {
        type: "repo",
        url: "https://github.com/lisa-desousa/rick_and_morty_app",
      },
    ],
  },
  {
    id: 3,
    featured: true,
    images: [img("dogapp_mockup.webp")],
    links: [{ type: "site", url: "https://dog-app-thwi.vercel.app/" }],
  },
  {
    id: 4,
    images: [img("backend.webp")],
    links: [
      {
        type: "repo",
        url: "https://github.com/lisa-desousa/f25d_backend_slutprojekt",
      },
    ],
  },
];
