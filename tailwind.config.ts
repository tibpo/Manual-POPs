import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "Segoe UI", "sans-serif"],
      },
      colors: {
        cream: "#FAF8F5",
        crimson: {
          DEFAULT: "#D41126",
          dark: "#AD0D1F",
          light: "#FEF2F2",
          border: "#FECACA",
        },
        stoneink: "#1C1917",
      },
    },
  },
  plugins: [],
};

export default config;
