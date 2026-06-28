import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Capacitor 打包需使用相对路径，否则 APK 内资源加载会失败
  base: './',
  plugins: [react(), tailwindcss()],
})
