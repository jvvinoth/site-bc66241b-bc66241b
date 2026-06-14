/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B4513',
        secondary: '#D2691E',
        accent: '#FF6B35',
        'accent-dark': '#E55A2B',
        background: '#FFF8F0',
        surface: '#F5E6D3',
        text: '#2C1810',
        'text-muted': '#8B7355',
        border: '#E8D4B8',
        success: '#4A7C59',
      },
      fontFamily: {
        display: ['Crimson Text', 'serif'],
        tamil: ['Hind Madurai', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      lineHeight: {
        tight: '1.2',
        relaxed: '1.7',
        loose: '1.8',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '2xl': '1rem',
      },
      boxShadow: {
        'lg': '0 10px 25px rgba(139, 69, 19, 0.08)',
        'xl': '0 20px 40px rgba(139, 69, 19, 0.12)',
        'md': '0 4px 12px rgba(255, 107, 53, 0.25)',
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [],
}
