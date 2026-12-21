import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Custom domain (stu25.com) and local preview both use `/`.
// For a GitHub Pages project site, set `base` to `/<repo-name>/`.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
