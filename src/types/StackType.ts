export type StackCategory =
  | "frontend"
  | "language"
  | "styling"
  | "content"
  | "backend"
  | "mobile"
  | "design";

export type StackItem = {
  tools: string;
  category: StackCategory;
};
