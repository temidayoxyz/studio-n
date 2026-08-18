import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/studio-n/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        jewelry: resolve(__dirname, 'jewelry.html'),
        atelier: resolve(__dirname, 'atelier.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
