export type StackCategory =
  | "frontend"
  | "language"
  | "styling"
  | "content"
  | "backend"
  | "mobile"
  | "design";

export type StackItem = {
  // tool names, written as the tools write them ("Next.js", "MySQL")
  tools: string;
  category: StackCategory;
};
