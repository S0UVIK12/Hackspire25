/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#16A34A',
          light: '#DCFCE7',
          dark: '#14863F',
        },
        orange: {
          DEFAULT: '#EA580C',
        },
        blue: {
          DEFAULT: '#0EA5E9',
        },
        status: {
          success: '#16A34A',
          warning: '#F59E0B',
          danger: '#EF4444',
          info: '#0EA5E9',
        },
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '48px',
      },
      fontFamily: {
        sans: [
          'Inter',
          'Segoe UI',
          'Roboto',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Helvetica Neue',
          'Arial',
          'Noto Sans',
          'Apple Color Emoji',
          'Segoe UI Emoji',
          'Segoe UI Symbol',
        ],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1rem',
          md: '1.25rem',
          lg: '1.5rem',
          xl: '2rem',
        },
      },
      gridTemplateColumns: {
        'mobile-4': 'repeat(4, minmax(0, 1fr))',
        'tablet-8': 'repeat(8, minmax(0, 1fr))',
        'desktop-12': 'repeat(12, minmax(0, 1fr))',
      },
      borderRadius: {
        btn: '10px',
        card: '12px',
        xl: '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 2px 10px rgba(0,0,0,0.04)',
        e1: '0 1px 2px rgba(0,0,0,0.06)',
        e2: '0 2px 6px rgba(0,0,0,0.08)',
        e3: '0 8px 20px rgba(0,0,0,0.10)',
        e4: '0 12px 28px rgba(0,0,0,0.12)',
        e5: '0 20px 40px rgba(0,0,0,0.16)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeSlide: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 300ms ease-out both',
        slideUp: 'slideUp 300ms ease-out both',
        fadeSlide: 'fadeSlide 300ms ease-in-out both',
      },
    },
  },
  plugins: [],
}