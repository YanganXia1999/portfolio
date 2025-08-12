import { defineConfig } from 'vite'

export default defineConfig({
  root:'./',
  build: {
    rollupOptions: {
      input: 'index.html' 
    }
  },
  server: {
    port: 5173,
    strictPort: true
  }
})