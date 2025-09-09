import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
<<<<<<< HEAD
    port: 3000,
    host: 'localhost',
    open: true,
=======
>>>>>>> cdeb9e5bbe0795990418cdae1283fa18e6f783d8
    fs: {
      // Allow serving files from one level up to the project root
      allow: ['..']
    }
  },
  // Add rewrite rules for proper routing
  appType: 'spa',
  // Use base path for production - important for Netlify
  base: '/'
})