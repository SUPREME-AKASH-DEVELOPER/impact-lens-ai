import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "hsl(var(--paper) / <alpha-value>)",
        sheet: "hsl(var(--sheet) / <alpha-value>)",
        ink: "hsl(var(--ink) / <alpha-value>)",
        soft: "hsl(var(--soft) / <alpha-value>)",
        rule: "hsl(var(--rule) / <alpha-value>)",
        filter: "hsl(var(--filter) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Schibsted Grotesk Variable", "system-ui", "sans-serif"],
        news: ["Newsreader Variable", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
