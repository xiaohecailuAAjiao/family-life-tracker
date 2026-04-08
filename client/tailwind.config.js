/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4A90D9',
          light: '#5BA0E8',
          dark: '#3A7BC8',
        },
        warm: {
          50: '#FFF8F0',
          100: '#FFEDDB',
          200: '#FDDDB8',
          300: '#FBC78A',
          400: '#F9AB55',
          500: '#F59226',
        }
      },
      fontFamily: {
        sans: ['PingFang SC', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
