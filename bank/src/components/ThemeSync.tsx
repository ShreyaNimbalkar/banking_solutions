"use client";

import { useEffect } from "react";
import { parseTheme, setThemeCookie, type Theme } from "@/lib/theme";

/** Aligns cookie / localStorage / system preference when no theme cookie exists yet. */
export default function ThemeSync() {
  useEffect(() => {
    const hasCookie = document.cookie.includes("theme=");
    if (hasCookie) {
      return;
    }

    let theme: Theme = "light";
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      theme = stored;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }

    const current = parseTheme(document.documentElement.getAttribute("data-theme") ?? undefined);
    if (theme !== current) {
      document.documentElement.setAttribute("data-theme", theme);
    }
    setThemeCookie(theme);
    localStorage.setItem("theme", theme);
  }, []);

  return null;
}
