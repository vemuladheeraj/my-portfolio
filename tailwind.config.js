/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#17191D',
        surface: '#202329',
        'surface-elevated': '#262A32',
        'surface-hover': '#2C323B',
        'border-subtle': '#383C43',
        'border-strong': '#4B515C',
        'text-primary': '#F4F4F5',
        'text-secondary': '#A1A1AA',
        'text-muted': '#71717A',
        accent: {
          DEFAULT: '#A3E635',
          hover: '#BEF264',
          subtle: 'rgba(163, 230, 53, 0.12)',
          border: 'rgba(163, 230, 53, 0.25)',
          muted: '#84CC16',
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        widest: '0.18em',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
