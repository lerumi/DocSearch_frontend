
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/DocSearch",
  server: { port: 3000 },
  plugins: [react()],
})
