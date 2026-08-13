/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        farm: {
          lightGreen: '#f0fdf4', // emerald 50
          green: '#10b981', // emerald 500
          darkGreen: '#047857', // emerald 700
          lightWarm: '#fffbeb', // amber 50
          warm: '#f59e0b', // amber 500
          darkWarm: '#b45309', // amber 700
          poultry: '#f97316', // orange 500
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
