import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base '/' works for a repository named Nadhiya-sekar.github.io.
// If you use a different repository name (e.g. "portfolio"), change base to '/portfolio/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
