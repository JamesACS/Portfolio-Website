import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
    "./mdx-components.tsx",
  ],
  theme: {
    extend: {
      colors: {
        // LCARS-inspired accent colors (sourced from CSS variables in globals.css)
        "lcars-orange": "rgb(var(--lcars-orange) / <alpha-value>)",
        "lcars-blue": "rgb(var(--lcars-blue) / <alpha-value>)",
        "lcars-lilac": "rgb(var(--lcars-purple) / <alpha-value>)",
        "lcars-peach": "rgb(var(--lcars-peach) / <alpha-value>)",
        // Site accent (used throughout)
        colordanger: "#d55138",
        colordangerbright: "#f37052",
        colorlink: "#3c8dbc",
      },
      fontFamily: {
        sans: [
          "var(--font-antonio)",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [typography],
};
export default config;
