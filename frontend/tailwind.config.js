/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#fff8f3',
          100: '#ffead8',
          200: '#ffd4b0',
          300: '#ffb87a',
          400: '#ff9c49',
          500: '#ff913d',
          600: '#e8822e',
          700: '#c96d1f',
          800: '#a85a15',
          900: '#7c3f0a',
        },
        sidebar: '#141414',
      },
    },
  },
  plugins: [],
}
