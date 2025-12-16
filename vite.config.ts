import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Ensure the build output works correctly on Vercel
  base: '/',
  define: {
    // Correctly map the VITE_API_KEY from Vercel environment variables to process.env.API_KEY
    'process.env.API_KEY': JSON.stringify(process.env.VITE_API_KEY)
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})