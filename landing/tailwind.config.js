/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        midnight: "#141318",
        mist: "#f4f1e8",
        indigo: {
          DEFAULT: "#ff2e88",
          soft: "#ffd400",
        },
        emerald: {
          DEFAULT: "#ffd400",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 2px #6366F1, 0 0 28px rgba(255, 46, 136, 0.4)",
        card: "0 24px 60px rgba(20, 19, 24, 0.18)",
      },
    },
  },
  plugins: [],
};
