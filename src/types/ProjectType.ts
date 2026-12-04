export type ProjectLinkType = "site" | "repo";

export type ProjectLink = {
  type: ProjectLinkType;
  url: string;
};

export type Project = {
  id: number;
  // visas alltid; övriga visas först när man klickar på "visa alla"
  featured?: boolean;
  // 0, 1 eller flera bilder. Utan bilder visas en reservyta i temats färger.
  images: string[];
  links: ProjectLink[];
};
