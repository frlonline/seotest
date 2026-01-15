/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#121223",
        orange: {
          DEFAULT: "#FF9D2A",
          hover: "#e68a25",
        }
      },
    },
  },
  plugins: [],
}
