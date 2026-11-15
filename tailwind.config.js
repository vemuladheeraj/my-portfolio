/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Graphite / Signal Design System
        background: '#0B0D0F',
        surface: '#121619',
        'surface-raised': '#1A2024',
        'surface-hover': '#1F262B',
        line: '#2A3335',
        'border-subtle': '#2A3335',
        'border-strong': '#3D494B',
        'text-primary': '#F2F4F1',
        'text-secondary': '#A0AAA7',
        'text-muted': '#727D7B',
        accent: {
          DEFAULT: '#C5F467', // Electric-lime / acid-green
          hover: '#D4F788',
          ink: '#17200C',     // Text on accent
          subtle: 'rgba(197, 244, 103, 0.12)',
          border: 'rgba(197, 244, 103, 0.28)',
          muted: '#9EC943',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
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
