import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps the build portable (Vercel, Netlify, GitHub Pages, any subfolder).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
