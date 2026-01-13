/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F172A",
        accent: "#1E40AF",
        background: "#0A0F1C",
        text: "#E2E8F0",
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
