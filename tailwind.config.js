/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        secondary: '#09090b', // zinc-950
        accent: '#ef4444', // red-500
        primaryText: '#ffffff',
        secondaryText: '#a1a1aa', // zinc-400
        border: '#27272a', // zinc-800
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      animation: {
        'glow': 'glow 8s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { opacity: 0.4, transform: 'scale(1)' },
          '100%': { opacity: 0.8, transform: 'scale(1.1)' },
        }
      }
    },
  },
  plugins: [],
}
