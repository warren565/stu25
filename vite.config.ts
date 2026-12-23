import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative asset paths so the build works at a domain root and under
// https://warren565.github.io/stu25/.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
