/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#0c0f0d',
          900: '#121713',
          800: '#1a211b',
          700: '#2a332b',
        },
        cream: {
          50: '#faf7f0',
          100: '#f3ecdd',
          200: '#e5d9bf',
        },
        gold: {
          300: '#e7c86e',
          400: '#d4af4e',
          500: '#c9a13b',
          600: '#a98429',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
