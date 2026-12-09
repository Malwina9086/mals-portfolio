import { useEffect, useState } from "react";
import { readPreference, writePreference } from "./preferences";

type Theme = "light" | "dark";
const mediaQuery = "(prefers-color-scheme: dark)";

function savedTheme(): Theme | null {
  const theme = readPreference("theme");
  return theme === "light" || theme === "dark" ? theme : null;
}

function systemTheme(): Theme {
  return window.matchMedia(mediaQuery).matches ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function initTheme() {
  applyTheme(savedTheme() ?? systemTheme());
}

export function useTheme() {
  const [preference, setPreference] = useState(savedTheme);
  const [system, setSystem] = useState(systemTheme);
  const theme = preference ?? system;

  useEffect(() => {
    const media = window.matchMedia(mediaQuery);
    const update = () => setSystem(media.matches ? "dark" : "light");
    media.addEventListener("change", update);
    update();
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setPreference(next);
    writePreference("theme", next);
  }

  return { theme, toggle };
}
