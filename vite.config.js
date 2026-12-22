import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/tp-final-progamacion-web-2/',
  plugins: [react()],
})
