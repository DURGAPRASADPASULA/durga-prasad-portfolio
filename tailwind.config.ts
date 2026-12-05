import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#080808",
        surface: "#101010",
        vermilion: "#F04A23",
        "vermilion-bright": "#FF562E",
      },
      fontFamily: {
        display: ["'Anton'", "Impact", "'Arial Narrow'", "sans-serif"],
        sans: ["'Space Grotesk'", "system-ui", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "Consolas", "monospace"],
        script: ["'Caveat'", "'Segoe Script'", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
