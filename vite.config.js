// Import the defineConfig helper from Vite for type-safe configuration
import { defineConfig } from 'vite'

// Import the official Vite plugin for React (enables JSX transform + Fast Refresh)
import react from '@vitejs/plugin-react'

// Export the Vite configuration object
export default defineConfig({
  plugins: [react()],
  // Required for GitHub Pages — sets the asset base path to the repo name
  base: '/product-designer-portfolio/',
  // Dev server config — bind dual-stack (IPv4 + IPv6) so localhost & 127.0.0.1 both work
  server: {
    host: '::',
    port: 5173,
    open: true,
  },
})
