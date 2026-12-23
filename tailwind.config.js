/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#070707',
        surface: {
          1: '#111111',
          2: '#141414',
        },
        muted: '#A5A5A5',
        emeraldAccent: {
          DEFAULT: '#22C55E',
          hover: '#16A34A',
          soft: 'rgba(34, 197, 94, 0.12)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        emeraldGlow: '0 0 0 1px rgba(34, 197, 94, 0.25), 0 16px 48px -12px rgba(34, 197, 94, 0.18)',
        cardDark: '0 20px 50px -24px rgba(0, 0, 0, 0.85)',
        cardLight: '0 14px 40px -20px rgba(10, 10, 10, 0.12)',
      },
    },
  },
  plugins: [],
};
