/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FBF8F3',
          100: '#F7F2E9',
          200: '#EFE7D6',
          300: '#E4D8C0',
          400: '#D2C2A2',
        },
        coffee: {
          400: '#6B5644',
          500: '#4A3829',
          600: '#3A2D20',
          700: '#2A2017',
          800: '#1F1812',
          900: '#15110D',
        },
        gold: {
          400: '#C9A961',
          500: '#B8945A',
          600: '#A07D45',
        },
        terracotta: {
          400: '#C67B5C',
          500: '#B06A4D',
          600: '#985540',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
        super: '0.3em',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        zoomOut: {
          '0%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1.05)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) forwards',
        fadeIn: 'fadeIn 0.8s ease forwards',
        scaleIn: 'scaleIn 0.6s cubic-bezier(0.22,1,0.36,1) forwards',
        slideDown: 'slideDown 0.3s ease forwards',
        zoomOut: 'zoomOut 6s ease forwards',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
