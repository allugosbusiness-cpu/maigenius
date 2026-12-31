/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: '#381522',
        wine: '#65263B',
        'dusty-rose': '#C98C9E',
        blush: '#F0D5DC',
        ivory: '#FFF8F1',
        champagne: '#DCC5A1',
        'soft-charcoal': '#252024',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        'float': 'float 7s ease-in-out infinite',
        'float-slow': 'float 12s ease-in-out infinite',
        'glow': 'glow 6s ease-in-out infinite alternate',
        'sparkle': 'sparkle 2.5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'petal-fall': 'petalFall 14s linear infinite',
        'envelope-open': 'envelopeOpen 0.7s ease-out forwards',
        'letter-reveal': 'letterReveal 0.8s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        glow: {
          '0%': { opacity: '0.35', transform: 'scale(1)' },
          '100%': { opacity: '0.7', transform: 'scale(1.2)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1.2) rotate(180deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateY(105vh) rotate(720deg)', opacity: '0' },
        },
        envelopeOpen: {
          '0%': { transform: 'rotateX(0deg)', height: 'var(--env-h)' },
          '100%': { transform: 'rotateX(110deg)', height: '0' },
        },
        letterReveal: {
          '0%': { opacity: '0', transform: 'translateY(20px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
