/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,ts}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        midnight: "#0B1020",
        mist: "#F8FAFC",
        indigo: {
          DEFAULT: "#6366F1",
          soft: "#818CF8",
        },
        emerald: {
          DEFAULT: "#10B981",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 2px #6366F1, 0 0 24px rgba(99, 102, 241, 0.45)",
      },
    },
  },
  plugins: [],
};
