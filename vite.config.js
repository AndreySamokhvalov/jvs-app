// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 3000,
    open: true
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['legacy-js-api'], // Подавляем предупреждения
        api: 'modern-compiler' // Используем современный API
      }
    }
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})