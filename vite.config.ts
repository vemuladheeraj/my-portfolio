import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Relative base so the same build works at vemuladheeraj.github.io/my-portfolio/
// and at the custom domain root (dheeraj.is-a.dev).
export default defineConfig({
  base: './',
  plugins: [react()],
})
