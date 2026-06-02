export type Theme = "light" | "dark";

export const THEME_COOKIE = "theme";

export function parseTheme(value: string | undefined): Theme {
  return value === "dark" ? "dark" : "light";
}

export function setThemeCookie(theme: Theme) {
  document.cookie = `${THEME_COOKIE}=${theme};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`;
}

export function getThemeFromDocument(): Theme {
  if (typeof document === "undefined") {
    return "light";
  }
  return parseTheme(document.documentElement.getAttribute("data-theme") ?? undefined);
}
