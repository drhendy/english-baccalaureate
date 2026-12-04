/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Cairo", "Tajawal", "Segoe UI", "Tahoma", "Arial", "sans-serif"],
        display: ["Cairo", "Tajawal", "Segoe UI", "Tahoma", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#b0d4ff",
          500: "#0b6cff",
          600: "#0057d9",
          700: "#0046ad",
          800: "#0a3d91",
          900: "#0b2a5b",
          950: "#071d40",
        },
        gold: {
          100: "#fef3c7",
          300: "#f7c948",
          400: "#f2b705",
          500: "#e5a800",
          600: "#c78d02",
        },
        ink: "#12233d",
        surface: "#f6f8fc",
        muted: "#5b6b82",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,42,91,.06), 0 8px 24px -12px rgba(11,42,91,.18)",
        lift: "0 2px 4px rgba(11,42,91,.08), 0 16px 32px -12px rgba(11,42,91,.28)",
      },
    },
  },
  plugins: [],
};
