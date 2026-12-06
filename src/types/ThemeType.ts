// must match tokens.css: light is the default, [data-theme="dark"] overrides the colors
export type Theme = "light" | "dark";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}
