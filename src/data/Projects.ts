import type { Project } from "../types/ProjectType";

const img = (file: string) => `${import.meta.env.BASE_URL}${file}`;

// title and description are in data/locales (keyed by id), since they are translated
// the projects are shown in this order, so the ids don't follow it; the first one starts open
export const projects: Project[] = [
  {
    id: 6,
    kind: "internship",
    tech: ["react", "typescript", "framer motion"],
    images: [img("compare_modal_desktop.webp"), img("compare_mobile.webp")],
    links: [{ type: "site", url: "https://tripoint.com/" }],
  },
  {
    id: 1,
    kind: "client",
    tech: ["next.js", "tailwind", "sanity"],
    images: [img("cadesto_mockup_2device.webp"), img("cadesto_mockup.webp")],
    links: [{ type: "site", url: "https://www.cadestofastigheter.se/" }],
  },
  {
    id: 3,
    kind: "group",
    tech: ["react", "express", "mysql"],
    images: [img("dogapp_mockup.webp")],
    links: [{ type: "site", url: "https://dog-app-thwi.vercel.app/" }],
  },
  {
    id: 2,
    kind: "mobile",
    tech: ["react native", "expo router", "typescript"],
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
    kind: "internship",
    tech: ["react", "typescript", "css"],
    images: [img("image_modal.webp"), img("image_modal_zoomed.webp")],
    links: [{ type: "site", url: "https://sneakysteve.com/" }],
  },
  {
    id: 4,
    kind: "backend",
    tech: ["express", "mysql"],
    images: [img("backend.webp")],
    links: [
      {
        type: "repo",
        url: "https://github.com/lisa-desousa/f25d_backend_slutprojekt",
      },
    ],
  },
];

// the screenshot in the hero's window, and the file name shown in its title bar
export const heroImage = {
  src: img("compare_bar_desktop.webp"),
  fileName: "compare-products.tsx",
};
