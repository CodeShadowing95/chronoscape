/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'paris': {
          DEFAULT: '#D4AF37',
          dark: '#8B0000',
        },
        'cretaceous': {
          DEFAULT: '#228B22',
          dark: '#CC7722',
        },
        'florence': {
          DEFAULT: '#8B0000',
          light: '#F5F5DC',
        },
      },
    },
  },
  plugins: [],
}
