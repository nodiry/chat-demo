import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { brand } from './brand.ts'
import path from 'path'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), brand('Secure Chat')],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
