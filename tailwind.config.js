/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Chat Phap Ly color scheme
        primary: {
          DEFAULT: '#136dec',
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#136dec',
          600: '#1060d4',
          700: '#0d4eb0',
          800: '#0a3d8c',
          900: '#082c68',
        },
        background: {
          light: '#f6f7f8',
          dark: '#101822',
        },
        surface: {
          light: '#ffffff',
          dark: '#1a2430',
        },
        'text-primary': {
          light: '#0d131b',
          dark: '#f6f7f8',
        },
        'text-secondary': {
          light: '#4c6c9a',
          dark: '#a0b3d1',
        },
        border: {
          light: '#e7ecf3',
          dark: '#2c3a4a',
        },
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
      },
      spacing: {
        '18': '4.5rem',
        '112': '28rem',
        '128': '32rem'
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    }
  },
  plugins: []
}
