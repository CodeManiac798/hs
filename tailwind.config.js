/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm cream / beige base
        cream: {
          50: "#FDFBF6",
          100: "#FBF6EC",
          200: "#F6EEDD",
          300: "#EFE3CC",
          400: "#E7D6B8",
        },
        sand: {
          100: "#F1E7D6",
          200: "#E5D6BE",
          300: "#D8C3A2",
          400: "#C8AC83",
        },
        // Muted terracotta accent
        terracotta: {
          300: "#D99B7C",
          400: "#CC7E5C",
          500: "#BC6443",
          600: "#A4502F",
          700: "#844027",
        },
        // Warm wood browns
        wood: {
          400: "#7C5A3C",
          500: "#5F4326",
          600: "#4A3320",
          700: "#382517",
          800: "#241710",
        },
        // Deep maroon accents
        maroon: {
          500: "#7A2E2C",
          600: "#5E2120",
          700: "#481918",
        },
        // Warm gold highlights (minimal)
        gold: {
          300: "#E2C275",
          400: "#D2A94F",
          500: "#BF9237",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dmsans)", "system-ui", "sans-serif"],
      },
      transitionDuration: {
        400: "400ms",
      },
      boxShadow: {
        soft: "0 18px 40px -18px rgba(74, 51, 32, 0.35)",
        card: "0 24px 60px -24px rgba(56, 37, 23, 0.45)",
        glow: "0 0 0 1px rgba(210, 169, 79, 0.25), 0 24px 60px -24px rgba(56, 37, 23, 0.5)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        steam: {
          "0%": { opacity: "0", transform: "translateY(0) scaleX(1)" },
          "40%": { opacity: "0.5" },
          "100%": { opacity: "0", transform: "translateY(-40px) scaleX(1.6)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease forwards",
        float: "float 6s ease-in-out infinite",
        steam: "steam 3.5s ease-out infinite",
      },
    },
  },
  plugins: [],
};
