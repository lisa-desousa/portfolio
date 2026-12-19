import type { ProjectId, ProjectKind, ProjectLinkType } from "./ProjectType";
import type { StackCategory } from "./StackType";

export const languages = ["sv", "en"] as const;
export type Language = (typeof languages)[number];

export function isLanguage(value: unknown): value is Language {
  return languages.includes(value as Language);
}

// Every language file in data/locales must follow this shape, so TypeScript reports a missing text.
// Words in the nav, labels, tags, links and buttons are lowercase on purpose (part of the design).
export type Translations = {
  skipLink: string;
  // names the sv/en button group for screen readers
  language: string;
  // describes switching to the other language
  switchLanguage: string;
  theme: {
    toDark: string;
    toLight: string;
  };
  // nav links and the section labels (~/about)
  sections: {
    about: string;
    projects: string;
    contact: string;
  };
  hero: {
    role: string;
    // the bold first sentence, then the rest of the line
    leadStrong: string;
    leadRest: string;
    seeProjects: string;
    imageAlt: string;
  };
  about: {
    heading: string;
    intro: string;
    ecommerce: string;
    stackHeading: string;
  };
  stack: Record<StackCategory, string>;
  projectsHeading: string;
  projects: Record<ProjectId, { title: string; description: string }>;
  projectKinds: Record<ProjectKind, string>;
  projectLinks: Record<ProjectLinkType, string>;
  projectImageAlt: (title: string) => string;
  cv: {
    view: string;
    download: string;
  };
  contact: {
    question: string;
    cta: string;
    email: string;
    phone: string;
  };
  backToTop: string;
};
