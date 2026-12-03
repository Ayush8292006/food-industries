/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pine: '#153B2B',
        'pine-deep': '#0E291E',
        'pine-light': '#1E503B',
        leaf: '#3F7D3A',
        'leaf-dark': '#2E602A',
        wheat: '#E3A82B',
        'wheat-dark': '#B88318',
        'wheat-soft': '#F5D68E',
        cream: '#FAF5E6',
        oat: '#F0E6CC',
        'oat-dark': '#E2D4B0',
        soil: '#2B2018',
        'soil-muted': '#5C4D40',
        chilli: '#C8452B',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 20px 50px -20px rgba(21, 59, 43, 0.14)',
        card: '0 10px 30px -12px rgba(43, 32, 24, 0.08)',
        'card-hover': '0 24px 48px -16px rgba(21, 59, 43, 0.18)',
      },
    },
  },
  plugins: [],
};
