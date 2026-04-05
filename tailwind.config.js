/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff6fb',
          100: '#ffe7f4',
          200: '#ffcde8',
          300: '#f8a6d2',
          400: '#ee78b7',
          500: '#dd4e97',
          600: '#bf347b',
          700: '#97255f',
        },
        rosegold: {
          50: '#fff9f3',
          100: '#ffefdd',
          200: '#fedeb8',
          300: '#f8c183',
          400: '#f1a456',
          500: '#e6882c',
          600: '#c96a14',
          700: '#9e500f',
        },
        plum: {
          500: '#6f426f',
          600: '#583157',
          700: '#442543',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        bloom: '0 20px 60px rgba(151, 37, 95, 0.18)',
      },
    },
  },
  plugins: [],
}
