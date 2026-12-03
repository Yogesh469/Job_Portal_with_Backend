import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({
  plugins: [react() ,tailwindcss()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
      '/api2': 'http://localhost:3000',
      '/api3': 'http://localhost:3000',
      '/api4': 'http://localhost:3000',
    },
  },
})
