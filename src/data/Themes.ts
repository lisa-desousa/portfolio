import type { Theme } from "../types/ThemeType";

// id måste matcha [data-theme="..."] i tokens.css. Det första temat är standard.
export const themes: Theme[] = [
  {
    id: "peach",
    label: "Peach & lavender",
    swatch: "linear-gradient(45deg, #fbc2eb, #a6c1ee, #fdcbb8)",
  },
  {
    id: "sage",
    label: "Sage & sand",
    swatch: "linear-gradient(45deg, #d8e2c9, #b7c9a8, #f1e3c8)",
  },
  {
    id: "plum",
    label: "Midnight plum",
    swatch: "linear-gradient(45deg, #5b3a6e, #2f3f6b, #6b3f4a)",
  },
];
