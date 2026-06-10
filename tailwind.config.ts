import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0f1f40",
          50: "#f0f4fc",
          100: "#dce6f9",
          200: "#b9cdf3",
          300: "#85a5e9",
          400: "#4d78da",
          500: "#2855c5",
          600: "#1a3fa8",
          700: "#173288",
          800: "#162a70",
          900: "#0f1f40",
          950: "#070e1f",
        },
        gold: {
          DEFAULT: "#c9a227",
          light: "#e6c84a",
          dark: "#a07d18",
          muted: "#f0e0a0",
        },
        cream: {
          DEFAULT: "#f8f6f0",
          dark: "#ede9df",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      container: {
        center: true,
        padding: { DEFAULT: "1.25rem", sm: "2rem", lg: "3rem", xl: "4rem" },
        screens: { xl: "1280px" },
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-right": "slideRight 0.6s ease forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-15px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
