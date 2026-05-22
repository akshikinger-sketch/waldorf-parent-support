/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#faf7f0',
          100: '#f5ede3',
          200: '#ede3d5',
          300: '#e4d4c1',
          400: '#d9c4ab',
          500: '#ccb494',
          600: '#b89c75',
          700: '#a08460',
          800: '#866d50',
          900: '#6e5641',
        },
        warm: {
          beige: '#e8dcc8',
          sand: '#d4c4b0',
          sage: '#b8c9a8',
          terracotta: '#c97c6a',
          ochre: '#c4933e',
          rust: '#b85c42',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      }
    },
  },
  plugins: [],
}
