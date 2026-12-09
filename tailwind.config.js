/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'Times New Roman', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        canvas: '#F8F6F1',
        band: '#EFECE4',
        surface: '#FFFFFF',
        ink: '#122320',
        'ink-muted': '#4A5C58',
        hairline: '#E2DDD3',
        'hairline-strong': '#D3CCC0',
        accent: {
          DEFAULT: '#0F5C4D',
          hover: '#0B463B',
          tint: '#E6F2EF',
        },
        bronze: '#9A6B3F',
        danger: '#A3342B',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '14px',
        xl: '20px',
      },
      maxWidth: {
        shell: '1180px',
      },
      boxShadow: {
        raised: '0 1px 2px rgba(18, 35, 32, 0.04), 0 8px 24px -12px rgba(18, 35, 32, 0.18)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [],
};
