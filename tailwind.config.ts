import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "pulse-soft": "pulseSoft 2.8s ease-in-out infinite",
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": {
            boxShadow: "0 0 0 0 rgba(56, 189, 248, 0.32)",
          },
          "50%": {
            boxShadow: "0 0 0 8px rgba(56, 189, 248, 0)",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
