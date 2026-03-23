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
        bakir: {
          DEFAULT: "#C17A3A",
          light: "#D4956A",
          dark: "#8B5E2B",
          glow: "#C17A3A33",
        },
        surface: {
          DEFAULT: "#1A1614",
          light: "#241F1B",
          dark: "#0D0D0D",
        },
        cream: {
          DEFAULT: "#F5F0EB",
          muted: "#9B8E82",
        },
      },
      fontFamily: {
        heading: ["var(--font-outfit)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "shimmer": "shimmer 2.5s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "slide-up": "slide-up 0.6s ease-out",
        "fade-in": "fade-in 0.8s ease-out",
      },
      keyframes: {
        shimmer: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px #C17A3A22" },
          "50%": { boxShadow: "0 0 40px #C17A3A44" },
        },
        "slide-up": {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      transitionTimingFunction: {
        apple: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C17A3A, #D4956A, #8B5E2B)",
        "dark-gradient": "linear-gradient(180deg, #0D0D0D 0%, #1A1614 50%, #0D0D0D 100%)",
        "hero-radial": "radial-gradient(ellipse at 50% 0%, #C17A3A15 0%, transparent 60%)",
      },
    },
  },
  plugins: [],
};
export default config;
