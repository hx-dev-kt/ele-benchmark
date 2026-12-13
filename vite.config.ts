import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/ele-benchmark/', // GitHub Pages project site path
  build: { outDir: 'docs' }, // Pages serves from /docs on main
  plugins: [react()],
  server: {
    host: true, // listen on all interfaces so LAN devices can connect
    allowedHosts: ['.local'] // allow mDNS hostnames like my-mac.local
  }
})
