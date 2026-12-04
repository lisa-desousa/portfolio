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
  projects: Record<
    number,
    { title: string; description: string; linkText: string }
  >;
  projectImageAlt: (title: string) => string;
  contact: {
    email: string;
    phone: string;
  };
};
