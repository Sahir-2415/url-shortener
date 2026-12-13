import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss()
  ],
  server:{
    proxy:{
      '/api':{
        target:'http://localhost:5000',
        changeOrigin:true
        // means request to /api/links from react gets forwarded to express server
      },
    }
  }
})
