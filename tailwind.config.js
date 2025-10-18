/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'electric-blue': {
          300: '#33e6ff',
          400: '#00d4ff',
          500: '#0099cc',
          600: '#0077aa',
          700: '#005588',
        },
        'neon-blue': '#00ffff',
        'dark-bg': '#0a0a0a',
        'card-bg': '#1a1a1a',
      },
      boxShadow: {
        'neon': '0 0 20px #00ffff, 0 0 40px #00d4ff, 0 0 60px #0099cc',
        'neon-sm': '0 0 10px #00ffff, 0 0 20px #00d4ff',
        'card': '0 8px 32px rgba(0, 212, 255, 0.1)',
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'pulse-neon': {
          '0%, 100%': {
            boxShadow: '0 0 20px #00ffff, 0 0 40px #00d4ff, 0 0 60px #0099cc',
          },
          '50%': {
            boxShadow: '0 0 10px #00ffff, 0 0 20px #00d4ff, 0 0 30px #0099cc',
          },
        },
        'glow': {
          'from': {
            textShadow: '0 0 20px #00ffff, 0 0 30px #00d4ff, 0 0 40px #0099cc',
          },
          'to': {
            textShadow: '0 0 10px #00ffff, 0 0 20px #00d4ff, 0 0 30px #0099cc',
          },
        },
      },
    },
  },
  plugins: [],
}