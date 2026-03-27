import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// https://vitejs.dev/config/
export default defineConfig({
  //publicDir: 'dist/assets',
  plugins: [
    vue(),
    vuetify({ autoImport: true }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    host: true,
    //open: 'dist/index.html',
    proxy: {

      // The frontend expects a WebSocket endpoint located at: http://dirman-home.local:80
      // Because the frontend normally communicates with the ESP32 via WebSockets.

      // '/ws': {
      //   target: 'http://dirman-home.local:80',
      //   changeOrigin: true,
      //   ws: true
      // },
      // '/.*': {
      //   target: 'http://dirman-home.local:80',
      //   changeOrigin: true,  
      //   ws: true      
      // }

    }
  }
})
