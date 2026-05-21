import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#15171a",
        paper: "#f8f7f4",
        line: "#dfddd7",
        muted: "#737067",
        teal: "#087f7a",
        amber: "#c4822e",
        rose: "#b04452"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 55px rgba(8, 127, 122, 0.12), 0 5px 18px rgba(196, 130, 46, 0.08)",
        button: "0 12px 26px rgba(8, 127, 122, 0.18)",
        dark: "0 22px 60px rgba(0, 0, 0, 0.34), 0 6px 18px rgba(20, 184, 166, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
