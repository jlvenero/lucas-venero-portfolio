/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'], // Ou outra fonte serifada do Google Fonts
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}