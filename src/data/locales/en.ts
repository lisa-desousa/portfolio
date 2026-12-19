import type { Translations } from "../../types/TranslationsType";

export const en: Translations = {
  skipLink: "Skip to content",
  language: "Language",
  switchLanguage: "Switch language to Swedish",
  theme: {
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
  },
  sections: {
    about: "about",
    projects: "projects",
    contact: "contact",
  },
  hero: {
    role: "frontend developer",
    leadStrong: "Well-versed in the JavaScript ecosystem,",
    leadRest: "with an eye for UX and a habit of shipping.",
    seeProjects: "see my projects",
    imageAlt: "Screenshot of the compare products feature",
  },
  about: {
    heading: "A developer who thinks like a user.",
    intro:
      "Before I started coding, I studied psychology: how people think, make decisions and behave. Now I build digital products, and that understanding shapes every choice along the way.",
    ecommerce:
      "I have experience independently taking projects from idea to launch; from design in Figma and system architecture to development in React/Next.js, deployment and SEO optimization. I am also experienced in modern e-commerce development with headless commerce, CMS solutions and integrations with external systems.",
    stackHeading: "stack",
  },
  stack: {
    frontend: "frontend",
    language: "language",
    styling: "styling",
    content: "content",
    backend: "backend",
    mobile: "mobile",
    design: "design",
  },
  projectsHeading: "Selected projects",
  projects: {
    "compare-products": {
      title: "Compare Products",
      description:
        "A feature for an e-commerce site that lets users select up to four products and compare them side by side. Selected products are collected in a sticky bar, and the comparison modal shows price, stock status and specifications, with a toggle to show only differences. Built during an internship with React, TypeScript, SCSS modules and Framer Motion.",
    },
    cadesto: {
      title: "Cadesto Fastigheter",
      description:
        "Cadesto is a property company focused on offering modern and sustainable housing. The website was designed and built from scratch based on the company's requirements, using technologies such as Next.js, Tailwind and Sanity.",
    },
    "dog-app": {
      title: "DogApp",
      description:
        "DogApp is a full-stack application built with React, Tailwind, Express and MySQL. It was made as a group project with the aim of developing collaboration skills and agile methodology.",
    },
    "rick-and-morty": {
      title: "Rick & Morty App",
      description:
        "A mobile app built with React Native, Expo Router and TypeScript. The app lets users browse characters from the show Rick & Morty, view details, save favorites and search/filter characters.",
    },
    "image-modal": {
      title: "Product Image Modal",
      description:
        "A desktop modal for an e-commerce site that shows product images in a larger size. Clicking an image zooms in, and the zoomed area follows the mouse so users can look at product details up close. Built during an internship.",
    },
    "cinema-backend": {
      title: "Backend with Express",
      description:
        "Database design and backend development with Express and MySQL. The project was based on the 'Cinema' domain and aimed to build a REST API that handles data related to movies, auditoriums and screenings.",
    },
  },
  projectKinds: {
    internship: "internship",
    client: "client",
    group: "group project",
    mobile: "mobile",
    backend: "backend",
  },
  projectLinks: {
    site: "visit the site",
    repo: "github repo",
  },
  projectImageAlt: (title) => `Screenshot of ${title}`,
  cv: {
    view: "view cv",
    download: "download cv",
  },
  contact: {
    question: "Need a frontend developer?",
    cta: "Send me an email.",
    email: "email",
    phone: "phone",
  },
  backToTop: "back to top",
};
