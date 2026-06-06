/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'space-indigo': '#111827',
        'charcoal': '#0F172A',
      },
      animation: {
        'orb-float': 'orbFloat 10s ease-in-out infinite',
        'orb-float-delayed': 'orbFloat 12s ease-in-out 5s infinite',
      },
      keyframes: {
        orbFloat: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-20px) scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}
