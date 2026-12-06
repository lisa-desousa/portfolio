import type { ProjectLinkType } from "./ProjectType";

export type Language = "sv" | "en";

// Every language file in data/locales must follow this shape, so TypeScript reports a missing text.
export type Translations = {
  // describes switching to the other language
  switchLanguage: string;
  theme: {
    toDark: string;
    toLight: string;
  };
  sections: {
    projects: string;
    contact: string;
  };
  about: {
    description: string;
  };
  // keyed by the project's id in data/Projects.ts
  projects: Record<number, { title: string; description: string }>;
  projectLinks: Record<ProjectLinkType, string>;
  projectImageAlt: (title: string) => string;
  // mostly for screen readers
  carousel: {
    label: (title: string) => string;
    previous: string;
    next: string;
    goTo: (n: number) => string;
    noImage: string;
  };
  showAllProjects: (count: number) => string;
  showFewerProjects: string;
  cv: {
    view: string;
    download: string;
  };
  contact: {
    email: string;
    phone: string;
  };
};
