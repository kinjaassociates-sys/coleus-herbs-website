/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Nature-inspired, premium herbal brand palette
        primary: {
          50: '#f2fdf4',
          100: '#e1f9e5',
          200: '#c4f2cd',
          300: '#92e5a7',
          400: '#58d07d',
          500: '#2cb85c',
          600: '#1fa34d',
          700: '#18863f',
          800: '#146837',
          900: '#0f552c',
          950: '#073318',
        },
        secondary: {
          50: '#faf8f3',
          100: '#f5f1e7',
          200: '#eae3cc',
          300: '#ddd0a8',
          400: '#cfb67f',
          500: '#c3a560',
          600: '#b5944e',
          700: '#96773f',
          800: '#7a6138',
          900: '#645031',
        },
        nature: {
          50: '#f6f9f3',
          100: '#e7efe0',
          200: '#cfdfc1',
          300: '#a8c796',
          400: '#7ea86a',
          500: '#5d8b48',
          600: '#486e39',
          700: '#3a5730',
          800: '#30472a',
          900: '#283a24',
        },
        // Studio cream sampled from the hero banner's own outer background
        // ring (avg of the image's 4 edge strips) so the section blends
        // seamlessly with the image edge.
        cream: '#F6F2E7',
        // Luxury botanical program (e-commerce redesign): warm ivory canvas
        // and an elegant, muted gold accent for hairline borders, badges
        // and premium CTAs. Deliberately understated — gold is an accent,
        // never a fill.
        ivory: '#FAF7F0',
        gold: {
          50: '#FBF7EC',
          100: '#F5ECD4',
          200: '#EAD8A8',
          300: '#DDBE7B',
          400: '#D0A94F',
          500: '#C19A3D',
          600: '#A87F2E',
          700: '#8A6528',
          800: '#715223',
          900: '#5C421F',
          950: '#3A2812',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'popup-in': 'popupIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        popupIn: {
          '0%': { opacity: '0', transform: 'scale(0.94) translateY(16px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
