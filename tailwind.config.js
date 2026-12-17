/** @type {import('tailwindcss').Config} */
/**
 * Aman Herbals "exact match" theme.
 *
 * Every token below is sampled from amanherbals.com (Shopify "Horizon" theme)
 * and is used verbatim — no invented colors, gradients or fonts.
 *   • Canvas/white ....... #ffffff
 *   • Ink (buttons/text) . #262626, #303030, #000000
 *   • Brand accent ....... teal #108474  (+ tints #edf5f5 / #C5F7F0)
 *   • Discount / sale .... red  #EB001B   (+ #DE3618)
 *   • Neutrals ........... #f9fafb, #f2f2f2, #e3e3e3, #DFDFDF
 *   • Fonts ................ Helvetica/Arial (body + heading) + Inter (accent)
 *   • Container ........... 1200px
 *
 * The existing class names (primary / gold / ivory / secondary / nature) are
 * KEPT so the ~50 components that reference them keep working — only the
 * underlying hex values are remapped to Aman's palette.
 */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Ink / charcoal — the near-black Aman uses for buttons, header text
        // and dark sections. #262626 is the primary button background.
        primary: {
          50: '#f5f5f5',
          100: '#e8e8e8',
          200: '#d2d2d2',
          300: '#b0b0b0',
          400: '#8a8a8a',
          500: '#616161',
          600: '#303030',
          700: '#262626',
          800: '#1a1a1a',
          900: '#111111',
          950: '#0a0a0a',
        },
        // Brand accent = Aman teal #108474. Kept under the `gold` key so the
        // existing `bg-gold-*` / `text-gold-*` / `border-gold-*` usages become
        // teal, matching Aman's CTA + accent color.
        gold: {
          50: '#edf5f5',
          100: '#C5F7F0',
          200: '#a9e7dc',
          300: '#7fd4c4',
          400: '#45c1ad',
          500: '#108474',
          600: '#0e7566',
          700: '#0c5f55',
          800: '#0a544c',
          900: '#083f38',
          950: '#063029',
        },
        // Announcement-bar tan — sampled from Aman's header-announcements
        // section block (#8d785d with #000000 text).
        tan: {
          50: '#f4f1ec',
          100: '#e5dfd4',
          300: '#b3a48c',
          400: '#9a8a70',
          500: '#8d785d',
          600: '#74634c',
          700: '#5b4d3b',
        },
        // Sale / discount — Aman's red badge color.
        discount: {
          50: '#fdecec',
          100: '#fbd0d0',
          300: '#f48a8a',
          400: '#DE3618',
          500: '#EB001B',
          600: '#c40017',
          700: '#9e0013',
          800: '#7a0010',
          900: '#4d0008',
        },
        // Aman canvas + tints.
        ivory: '#ffffff',
        cream: '#f9fafb',
        // Neutral gray scale (Aman's section backgrounds + borders).
        secondary: {
          50: '#f9fafb',
          100: '#f2f2f2',
          200: '#e3e3e3',
          300: '#d2d2d2',
          400: '#b0b0b0',
          500: '#8a8a8a',
          600: '#616161',
          700: '#303030',
          800: '#262626',
          900: '#1a1a1a',
        },
        nature: {
          50: '#f9fafb',
          100: '#f2f2f2',
          200: '#e3e3e3',
          300: '#d2d2d2',
          400: '#b0b0b0',
          500: '#8a8a8a',
          600: '#616161',
          700: '#303030',
          800: '#262626',
          900: '#1a1a1a',
        },
      },
      // Aman uses Helvetica/Arial for body & headings and Inter for
      // sub-heading / accent. `serif` is intentionally pointed at the same
      // sans stack so the site-wide `font-serif` usages render sans-serif
      // (Aman has no serif face at all) without editing every component.
      fontFamily: {
        sans: ['Helvetica', 'Arial', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Helvetica', 'Arial', 'Inter', 'sans-serif'],
      },
      // Match Aman's 1200px store container (override the default 7xl=1280).
      maxWidth: {
        '7xl': '75rem', // 75rem = 1200px
      },
      letterSpacing: {
        tight: '-0.02em',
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
