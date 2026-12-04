import type { ProjectLinkType } from "./ProjectType";

export type Language = "sv" | "en";

// allt som finns på flera språk. Varje språkfil i data/locales måste följa denna form,
// så att TypeScript säger till om en text saknas.
export type Translations = {
  // aria-label på språkknappen, beskriver bytet till det andra språket
  switchLanguage: string;
  sections: {
    projects: string;
    contact: string;
  };
  about: {
    description: string;
  };
  // texter per projekt, nyckeln är projektets id i data/Projects.ts
  projects: Record<number, { title: string; description: string }>;
  // knapptext för varje sorts länk
  projectLinks: Record<ProjectLinkType, string>;
  projectImageAlt: (title: string) => string;
  // texter för bildspelet i projektkorten (mest för skärmläsare)
  carousel: {
    label: (title: string) => string;
    previous: string;
    next: string;
    goTo: (n: number) => string;
    // när ett projekt saknar bild
    noImage: string;
  };
  showAllProjects: (count: number) => string;
  showFewerProjects: string;
  contact: {
    email: string;
    phone: string;
  };
};
