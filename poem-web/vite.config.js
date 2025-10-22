import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  return {
    plugins: [
      vue(),
      vueDevTools(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      },
    },
    server: {
      port: 5174,
      // proxy: {
      //   // 开发环境下，将对 poem-ui 的请求代理到 poem-ui 的开发服务器
      //   '/poem-ui.umd.js': {
      //     target: 'http://localhost:5173',
      //     changeOrigin: true,
      //   },
      //   '/poem-ui.css': {
      //     target: 'http://localhost:5173/dist',
      //     changeOrigin: true,
      //   }
      // }
    }
  }
})
