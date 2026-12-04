import type { Theme } from "../types/ThemeType";

// id måste matcha [data-theme="..."] i tokens.css, där färgerna finns. Det första temat är standard.
export const themes: Theme[] = [
  { id: "peach", label: "Peach & lavender" },
  { id: "sage", label: "Sage & sand" },
  { id: "plum", label: "Midnight plum" },
];
