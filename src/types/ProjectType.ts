export type ProjectLinkType = "site" | "repo";

export type ProjectLink = {
  type: ProjectLinkType;
  url: string;
};

// what kind of project it was; the word is translated in data/locales
export type ProjectKind = "internship" | "client" | "group" | "mobile" | "backend";

export type Project = {
  id: number;
  kind: ProjectKind;
  // technologies, shown lowercase after the kind ("internship · react · typescript")
  tech: string[];
  // shown side by side when the row is open; none means no image column
  images: string[];
  links: ProjectLink[];
};
