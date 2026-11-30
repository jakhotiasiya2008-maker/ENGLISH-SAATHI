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
        saathi: {
          50: "#fff8f0",
          100: "#feefdc",
          200: "#fcdab7",
          300: "#fabf89",
          400: "#f69a53",
          500: "#f27926", // Warm Saffron
          600: "#e35e1c",
          700: "#bc4417",
          800: "#96361a",
          900: "#792e18",
        },
        navy: {
          800: "#1a243b",
          900: "#0f172a",
        },
        accent: {
          emerald: "#10b981",
          sky: "#0284c7",
          purple: "#7c3aed",
          rose: "#f43f5e",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        devanagari: ["var(--font-noto-sans-devanagari)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(0, 0, 0, 0.05)",
        card: "0 6px 24px -4px rgba(0, 0, 0, 0.08)",
        chunky: "0 4px 0 0 rgba(0, 0, 0, 0.15)",
        "chunky-active": "0 1px 0 0 rgba(0, 0, 0, 0.15)",
      }
    },
  },
  plugins: [],
};

export default config;
