import type { Project } from "../types/ProjectType";
import { asset } from "../utils/asset.ts";

// title and description are in data/locales (keyed by id), since they are translated
export const projects: Project[] = [
  {
    id: "compare-products",
    kind: "internship",
    tech: ["react", "typescript", "framer motion"],
    images: [asset("compare_modal_desktop.webp"), asset("compare_mobile.webp")],
    links: [{ type: "site", url: "https://tripoint.com/" }],
  },
  {
    id: "cadesto",
    kind: "client",
    tech: ["next.js", "tailwind", "sanity"],
    images: [asset("cadesto_mockup_2device.webp"), asset("cadesto_mockup.webp")],
    links: [{ type: "site", url: "https://www.cadestofastigheter.se/" }],
  },
  {
    id: "dog-app",
    kind: "group",
    tech: ["react", "express", "mysql"],
    images: [asset("dogapp_mockup.webp")],
    links: [{ type: "site", url: "https://dog-app-thwi.vercel.app/" }],
  },
  {
    id: "rick-and-morty",
    kind: "mobile",
    tech: ["react native", "expo router", "typescript"],
    images: [asset("rick_morty_mockup.webp")],
    links: [{ type: "repo", url: "https://github.com/lisa-desousa/rick_and_morty_app" }],
  },
  {
    id: "image-modal",
    kind: "internship",
    tech: ["react", "typescript", "css"],
    images: [asset("image_modal.webp"), asset("image_modal_zoomed.webp")],
    links: [{ type: "site", url: "https://sneakysteve.com/" }],
  },
  {
    id: "cinema-backend",
    kind: "backend",
    tech: ["express", "mysql"],
    images: [asset("backend.webp")],
    links: [{ type: "repo", url: "https://github.com/lisa-desousa/f25d_backend_slutprojekt" }],
  },
];

// the screenshot in the hero's window, and the file name shown in its title bar
export const heroImage = {
  src: asset("compare_modal_desktop.webp"),
  fileName: "compare-products.tsx",
};
