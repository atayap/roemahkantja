/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#F9F7F2',
          100: '#F5F1E8',
          200: '#E8DFD0',
          900: '#5C5446',
        },
        navy: {
          50: '#F0F4F8',
          100: '#D9E2EC',
          200: '#BCCCDC',
          800: '#1B2A41',
          900: '#0F172A',
          950: '#0A0F1C',
        },
        gold: {
          50: '#FBF8E6',
          500: '#D4AF37',
          600: '#C5A028',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
