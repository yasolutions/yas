/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fefbf3',
          100: '#fdf4e1',
          200: '#fae6b5',
          300: '#f6d384',
          400: '#f1bc4f',
          500: '#eda92a',
          600: '#d4af37',
          700: '#b8860b',
          800: '#9a7c0a',
          900: '#7d6508',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
