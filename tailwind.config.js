/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // BarnaBus warm palette
        'hope-gold': {
          50: '#FBF8F0',
          100: '#F7EFD9',
          200: '#EDD9AA',
          300: '#E3C37B',
          400: '#D4A84B', // Primary gold
          500: '#C49430',
          600: '#A67826',
          700: '#855D1F',
          800: '#6B4A1A',
          900: '#533A15',
        },
        'hope-blue': {
          50: '#F0F7FB',
          100: '#D9EBF6',
          200: '#B3D7ED',
          300: '#7FBDE0',
          400: '#4BA3D4', // Primary blue
          500: '#308AC4',
          600: '#266EA6',
          700: '#1F5785',
          800: '#1A456B',
          900: '#153653',
        },
        'warm-white': '#FAF8F5',
        'deep-charcoal': '#1A1714',
        'soft-cream': '#F5F0E6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'burst': 'burst 0.6s ease-out forwards',
        'logo-reveal': 'logoReveal 1.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 168, 75, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212, 168, 75, 0.6)' },
        },
        burst: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.8)', opacity: '0.5' },
          '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
        logoReveal: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
