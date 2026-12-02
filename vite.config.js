import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `base` można zmienić, jeśli strona trafi do podkatalogu (np. '/tysia/').
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    port: 5173,
    open: false,
  },
})
