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
          lightGreen: '#f0fdf4',
          green: '#10b981',
          darkGreen: '#047857',
          lightWarm: '#fffbeb',
          warm: '#f59e0b',
          darkWarm: '#b45309',
          poultry: '#f97316',
          // Vibrant additions
          neonTeal: '#2dd4bf',
          deepBlue: '#1e3a8a',
          vividAmber: '#fbbf24',
          brightCoral: '#fb923c',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        }
      }
    },
  },
  plugins: [],
}
