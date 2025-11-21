/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');

module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sky: colors.sky,
        blue: colors.blue,
        indigo: colors.indigo,
        midnight: "#0B132B", // Fondo principal
        lavender: "#A5B4FC", // Acentos suaves
      },
    },
  },
  plugins: [],
};

