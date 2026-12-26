/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,ts}"],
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
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 2px #6366F1, 0 0 24px rgba(255, 46, 136, 0.45)",
      },
    },
  },
  plugins: [],
};
