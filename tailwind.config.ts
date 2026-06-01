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
        rose: {
          DEFAULT: "#F43F5E",
          dark: "#E11D48",
          light: "#FB7185",
        },
        blush: {
          DEFAULT: "#FDE8E9",
          dark: "#FBCFE8",
          light: "#FFF1F2",
        },
        ink: {
          DEFAULT: "#111827",
          muted: "#4B5563",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(17, 24, 39, 0.08)",
        card: "0 8px 32px -8px rgba(244, 63, 94, 0.12)",
        nav: "0 4px 20px -2px rgba(17, 24, 39, 0.08)",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse 80% 60% at 70% 20%, #FDE8E9 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 10% 80%, #FFF1F2 0%, transparent 50%)",
        "pink-gradient": "linear-gradient(135deg, #FFF1F2 0%, #FDE8E9 50%, #FECDD3 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
