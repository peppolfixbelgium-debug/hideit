import type { ThemePreference } from "./types";

export function resolveDark(theme: ThemePreference): boolean {
  if (theme === "dark") return true;
  if (theme === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyTheme(theme: ThemePreference): void {
  document.documentElement.classList.toggle("dark", resolveDark(theme));
}

export function watchSystemTheme(theme: ThemePreference, onChange: () => void): () => void {
  if (theme !== "system") return () => undefined;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const listener = () => onChange();
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}
