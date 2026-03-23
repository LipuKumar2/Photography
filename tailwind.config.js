/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light:   '#E8C97A',
          dark:    '#8B6914',
          50:  '#FBF5E6',
          100: '#F5E8C0',
          200: '#EDD48A',
          300: '#E8C97A',
          400: '#D4AF60',
          500: '#C9A84C',
          600: '#A8882C',
          700: '#8B6914',
          800: '#6B500C',
          900: '#4A3808',
        },
        ink:   '#0A0A0A',
        ash:   '#111111',
        smoke: '#1C1C1C',
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", 'Georgia', 'serif'],
        sans:    ["'DM Sans'",            'system-ui', 'sans-serif'],
        serif:   ["'Cormorant Garamond'", 'Georgia', 'serif'],
        mono:    ["'JetBrains Mono'",     'monospace'],
      },
      backgroundImage: {
        'gradient-gold':      'linear-gradient(135deg, #E8C97A 0%, #C9A84C 50%, #8B6914 100%)',
        'gradient-dark':      'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
        'gradient-gold-text': 'linear-gradient(135deg, #E8C97A, #C9A84C)',
        'gradient-radial':    'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'pulse-gold':  'pulseGold 2s ease-in-out infinite',
        'fade-up':     'fadeUp 0.7s ease-out forwards',
        'slide-in':    'slideIn 0.5s ease-out forwards',
        'spin-slow':   'spin 3s linear infinite',
      },
      keyframes: {
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-16px)' } },
        pulseGold:  { '0%,100%': { opacity: '0.6' }, '50%': { opacity: '1' } },
        fadeUp:     { from: { opacity: '0', transform: 'translateY(30px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn:    { from: { opacity: '0', transform: 'translateX(-30px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
      },
      boxShadow: {
        'gold':    '0 0 30px rgba(201,168,76,0.3)',
        'gold-lg': '0 8px 48px rgba(201,168,76,0.4)',
        'premium': '0 24px 60px rgba(0,0,0,0.5)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      spacing: {
        '18':  '4.5rem',
        '88':  '22rem',
        '128': '32rem',
      },
      screens: {
        'xs': '480px',
      },
    },
  },
  plugins: [],
};
