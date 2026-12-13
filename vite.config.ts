import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // listen on all interfaces so LAN devices can connect
    allowedHosts: ['.local'] // allow mDNS hostnames like my-mac.local
  }
})
