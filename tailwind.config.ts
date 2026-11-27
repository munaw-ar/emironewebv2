import type { Config } from "tailwindcss";

// Styling lives in src/index.css (tokens + component classes). Tailwind
// supplies the preflight reset and utilities for one-off layout needs.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Archivo Variable"', "Archivo", '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      colors: {
        bg: "var(--bg)",
        ink: "var(--ink)",
        mid: "var(--mid)",
        rule: "var(--rule)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
} satisfies Config;
