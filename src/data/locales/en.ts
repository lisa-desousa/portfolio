import type { Translations } from "../../types/TranslationsType";

export const en: Translations = {
  switchLanguage: "Switch language to Swedish",
  theme: {
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
  },
  sections: {
    projects: "Projects",
    contact: "Contact",
  },
  about: {
    description:
      "Frontend developer focused on the JavaScript ecosystem. Experienced in independently taking projects from idea to launch; from design in Figma and system architecture to development in React/Next.js, deployment and SEO optimization. Also experienced in modern e-commerce development with headless commerce, CMS solutions and integrations with external systems. My interdisciplinary academic background also gives me a particularly good understanding of UX, interaction design and user behavior.",
  },
  projects: {
    1: {
      title: "Cadesto Fastigheter",
      description:
        "Cadesto is a property company focused on offering modern and sustainable housing. The website was designed and built from scratch based on the company's requirements, using technologies such as Next.js, Tailwind and Sanity.",
    },
    2: {
      title: "Rick & Morty App",
      description:
        "A mobile app built with React Native, Expo Router and TypeScript. The app lets users browse characters from the show Rick & Morty, view details, save favorites and search/filter characters.",
    },
    3: {
      title: "DogApp",
      description:
        "DogApp is a full-stack application built with React, Express and MySQL, among others. It was made as a group project with the aim of developing collaboration skills and agile methodology.",
    },
    4: {
      title: "Backend with Express",
      description:
        "Database design and backend development with Express and MySQL. The project was based on the 'Cinema' domain and aimed to build a REST API that handles data related to movies, auditoriums and screenings.",
    },
    5: {
      title: "Product Image Modal",
      description:
        "A desktop modal for an e-commerce site that shows product images in a larger size. Clicking an image zooms in, and the zoomed area follows the mouse so users can look at product details up close. Built with React, TypeScript and CSS during an internship.",
    },
    6: {
      title: "Compare Products",
      description:
        "A feature for an e-commerce site that lets users select up to four products and compare them side by side. Selected products are collected in a sticky bar, and the comparison modal shows price, stock status and specifications, with a toggle to show only differences. Built during an internship with React, TypeScript, CSS and Framer Motion.",
    },
  },
  projectLinks: {
    site: "Visit the site",
    repo: "GitHub repo",
  },
  projectImageAlt: (title) => `Screenshot of ${title}`,
  carousel: {
    label: (title) => `Images from ${title}`,
    previous: "Previous image",
    next: "Next image",
    goTo: (n) => `Show image ${n}`,
    noImage: "No image available",
  },
  showAllProjects: (count) => `Show all projects (${count})`,
  showFewerProjects: "Show fewer projects",
  cv: {
    view: "View CV",
    download: "Download CV",
  },
  contact: {
    email: "Email",
    phone: "Phone",
  },
};
