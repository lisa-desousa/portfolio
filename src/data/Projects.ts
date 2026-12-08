import type { Project } from "../types/ProjectType";

const img = (file: string) => `${import.meta.env.BASE_URL}${file}`;

// title, description and link texts are in data/locales (keyed by id), since they are translated
// the projects are shown in this order, so the ids don't follow it
export const projects: Project[] = [
  {
    id: 6,
    featured: true,
    images: [
      img("compare_bar_desktop.webp"),
      img("compare_modal_desktop.webp"),
      img("compare_mobile.webp"),
    ],
    links: [{ type: "site", url: "https://tripoint.com/" }],
  },
  {
    id: 1,
    featured: true,
    images: [img("cadesto_mockup.webp"), img("cadesto_mockup_2device.webp")],
    links: [{ type: "site", url: "https://www.cadestofastigheter.se/" }],
  },
  {
    id: 3,
    featured: true,
    images: [img("dogapp_mockup.webp")],
    links: [{ type: "site", url: "https://dog-app-thwi.vercel.app/" }],
  },
  {
    id: 2,
    images: [img("rick_morty_mockup.webp")],
    links: [
      {
        type: "repo",
        url: "https://github.com/lisa-desousa/rick_and_morty_app",
      },
    ],
  },
  {
    id: 5,
    images: [img("image_modal.webp"), img("image_modal_zoomed.webp")],
    links: [{ type: "site", url: "https://sneakysteve.com/" }],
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
