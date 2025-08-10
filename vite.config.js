import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),
  ],
  theme:{
    extend:{
      colors:{
        "dark-purple": "#081A51",
        "light-white":"rgba(255,255,255,0.18)"
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
