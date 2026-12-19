import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./front/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#111317",
        surface: {
          DEFAULT: "#111317",
          dim: "#111317",
          bright: "#37393e",
          variant: "#333539",
          "container-lowest": "#0c0e12",
          "container-low": "#1a1c20",
          container: "#1e2024",
          "container-high": "#282a2e",
          "container-highest": "#333539",
        },
        "on-surface": {
          DEFAULT: "#e2e2e8",
          variant: "#e4beba",
        },
        outline: {
          DEFAULT: "#ab8985",
          variant: "#5b403d",
        },
        primary: {
          DEFAULT: "#ffb4ac",
          container: "#c92a2a",
          "fixed-dim": "#ffb4ac",
        },
        secondary: {
          DEFAULT: "#ffb77d",
          container: "#d97707",
          fixed: "#ffdcc3",
        },
        tertiary: {
          DEFAULT: "#4ae176",
          container: "#007a35",
        },
        hunger: {
          DEFAULT: "#fdba74",
          container: "#ea580c",
          fixed: "#ffedd5",
        },
        thirst: {
          DEFAULT: "#7dd3fc",
          container: "#0284c7",
          fixed: "#e0f2fe",
        },
      },
      fontFamily: {
        headline: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Public Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
