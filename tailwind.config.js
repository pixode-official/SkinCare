/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        ivory: '#FAF8F4',
        blush: '#F0E6E0',
        rose: '#D4A5A5',
        dusty: '#C4968E',
        sage: '#B5C4B1',
        mink: '#8B7B74',
        charcoal: '#3A3535',
        champagne: '#EDE0D4',
      },
    },
  },
  plugins: [],
}
