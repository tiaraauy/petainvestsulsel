import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  
  server: {
    port: 3000,
    host: 'localhost',
    open: true,
    
    // Optimasi untuk development
    hmr: {
      overlay: true
    },
    
    // Middleware untuk faster reload
    middlewareMode: false,
    
    // CORS
    cors: true
  },
  
  // Optimasi build untuk development
  build: {
    minify: false,  // Non-aktifkan minify di dev
    sourcemap: true
  },
  
  // Optimasi dependencies
  optimizeDeps: {
    include: ['vue', 'vue-router'],
    exclude: []
  }
})