export type ProjectId =
  | "compare-products"
  | "cadesto"
  | "dog-app"
  | "rick-and-morty"
  | "image-modal"
  | "cinema-backend";

export type ProjectLinkType = "site" | "repo";

export type ProjectLink = {
  type: ProjectLinkType;
  url: string;
};

// what kind of project it was; the word is translated in data/locales
export type ProjectKind = "internship" | "client" | "group" | "mobile" | "backend";

export type Project = {
  id: ProjectId;
  kind: ProjectKind;
  tech: string[];
  images: string[];
  links: ProjectLink[];
};
