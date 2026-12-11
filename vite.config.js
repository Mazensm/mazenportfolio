import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Served from https://mazensm.github.io/mazenportfolio/
  base: process.env.GITHUB_PAGES ? '/mazenportfolio/' : '/',
  plugins: [react()],
})
