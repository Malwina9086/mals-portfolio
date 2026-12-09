const colors = Object.fromEntries([
  "background",
  "surface",
  "foreground",
  "muted-foreground",
  "border",
  "emerald",
  "violet",
  "primary",
  "primary-foreground",
  "violet-outline",
  "emerald-chip",
  "violet-chip",
  "emerald-placeholder",
  "violet-placeholder",
  "control-border",
  "danger",
].map(name => [name, `rgb(var(--${name}) / <alpha-value>)`]));

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: { colors } },
  plugins: [],
};