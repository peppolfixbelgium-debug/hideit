/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./privacy.html", "./src/**/*.{ts,tsx}"],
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
      },
      boxShadow: {
        glow: "0 0 0 2px #6366F1, 0 0 28px rgba(99, 102, 241, 0.4)",
        card: "0 24px 60px rgba(11, 16, 32, 0.18)",
      },
    },
  },
  plugins: [],
};
