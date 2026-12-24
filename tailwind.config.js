/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Archivo Variable', 'system-ui', 'sans-serif'] },
      colors: {
        night: 'var(--night)',
        'night-2': 'var(--night-2)',
        line: 'var(--line)',
        gold: 'var(--gold)',
        azure: 'var(--azure)',
      },
    },
  },
  plugins: [],
};
