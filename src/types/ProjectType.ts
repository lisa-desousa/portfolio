export type ProjectLinkType = "site" | "repo";

export type ProjectLink = {
  type: ProjectLinkType;
  url: string;
};

export type Project = {
  id: number;
  // always shown; the others only after clicking "show all"
  featured?: boolean;
  // without images a placeholder in the theme's colors is shown
  images: string[];
  links: ProjectLink[];
};
