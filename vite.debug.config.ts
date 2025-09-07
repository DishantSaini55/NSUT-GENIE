import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs-extra'
import path from 'path'

// Creates a debug.js file that will be included in the build
// to help with deployment debugging
fs.writeFileSync(
  path.resolve(__dirname, 'src/debug.js'),
  `
// Debug information to help troubleshoot deployment issues
console.log("Debug info loaded");
window.debugInfo = {
  environment: import.meta.env.MODE,
  baseUrl: import.meta.env.BASE_URL,
  buildTime: "${new Date().toISOString()}",
  userAgent: navigator.userAgent,
  location: window.location.href,
  pathname: window.location.pathname
};

// Add debugging to window for runtime checks
window.addEventListener('DOMContentLoaded', () => {
  console.log("Current location:", window.location.href);
  console.log("Base path:", import.meta.env.BASE_URL);
  
  // Check if routing is working properly
  if (window.location.pathname !== '/' && 
      !window.location.pathname.includes('campus-pulse') && 
      !window.location.pathname.includes('study-hub')) {
    console.warn("Potentially problematic route detected:", window.location.pathname);
  }
});

// Export debug functions for use in app
export const getDebugInfo = () => window.debugInfo;
`
)

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      // Allow serving files from one level up to the project root
      allow: ['..']
    }
  },
  // Add rewrite rules for proper routing
  appType: 'spa',
  // Use base path for production - important for Netlify
  base: '/',
  build: {
    outDir: 'dist',
    // Generate source maps for easier debugging
    sourcemap: true,
    // Output build info for debugging
    reportCompressedSize: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
      },
      output: {
        manualChunks: {
          // Split vendor code into separate chunks for better caching
          vendor: ['react', 'react-dom', 'react-router-dom'],
          ui: ['framer-motion', 'react-icons']
        }
      }
    }
  }
})
