/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fbf7ee',
          100: '#f5edd4',
          200: '#ebd7a7',
          300: '#dec074',
          400: '#d0a446',
          500: '#b88628', // Earthy Gold / Saffron
          600: '#9b6a1e',
          700: '#7c4f1c',
          800: '#67401c',
          900: '#57361d',
        },
        rural: {
          green: '#1b4d3e', // Sahyadri Deep Green
          emerald: '#0f766e',
          saffron: '#d97706',
          terracotta: '#9a3412',
          cream: '#faf6f0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
