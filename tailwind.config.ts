import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary-black": "#1c1b18",
        "accent-gold": "#bfa37a",
        "light-beige": "#f5efe4",
        "page-bg": "#fbfbf9",
        "dark-bg": "#0f0f0e",
      },
      fontFamily: {
        syne: ["Syne", "serif"],
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
