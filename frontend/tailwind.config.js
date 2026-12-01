/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        // Brand
        brand: {
          50:  '#f0f0ff',
          100: '#e4e3ff',
          200: '#cccbff',
          300: '#aba8ff',
          400: '#8680ff',
          500: '#6457ff',
          600: '#4f38f7',
          700: '#4428e3',
          800: '#3920be',
          900: '#311d9a',
          950: '#1e1162',
        },
        // Neutral
        surface: {
          0:   '#ffffff',
          50:  '#f9f9fb',
          100: '#f3f3f7',
          200: '#e9e8f0',
          300: '#d6d4e4',
          400: '#a9a5c3',
          500: '#7c77a0',
          600: '#5c5880',
          700: '#484466',
          800: '#3b384f',
          900: '#28263a',
          950: '#16141f',
        },
      },
      animation: {
        'fade-in':       'fadeIn 0.2s ease-out',
        'fade-up':       'fadeUp 0.3s ease-out',
        'slide-in-left': 'slideInLeft 0.25s ease-out',
        'pulse-soft':    'pulseSoft 2s ease-in-out infinite',
        'bounce-soft':   'bounceSoft 0.5s ease-out',
      },
      keyframes: {
        fadeIn:      { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeUp:      { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideInLeft: { '0%': { opacity: '0', transform: 'translateX(-16px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        pulseSoft:   { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.5' } },
        bounceSoft:  { '0%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.05)' }, '100%': { transform: 'scale(1)' } },
      },
      boxShadow: {
        'card':    '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06)',
        'card-md': '0 2px 8px rgba(0,0,0,0.08), 0 8px 32px rgba(0,0,0,0.08)',
        'glow':    '0 0 0 3px rgba(100,87,255,0.2)',
      },
    },
  },
  plugins: [],
}
