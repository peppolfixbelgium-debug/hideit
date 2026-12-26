/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        alabaster: "#FAFAFC",
        ink: "#09090B",
        indigo: {
          DEFAULT: "#6366F1",
          soft: "#818CF8",
        },
        magenta: {
          DEFAULT: "#EC4899",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Instrument Serif", "Iowan Old Style", "Georgia", "serif"],
      },
      boxShadow: {
        lift: "0 18px 50px rgba(9, 9, 11, 0.06)",
        dock: "0 18px 40px rgba(9, 9, 11, 0.10)",
        frame: "0 0 0 1px rgba(99, 102, 241, 0.9), 0 0 0 6px rgba(99, 102, 241, 0.12), 0 18px 40px rgba(236, 72, 153, 0.12)",
      },
    },
  },
  plugins: [],
};
