import type { CapacitorConfig } from '@capacitor/cli'

/** Capacitor 配置：将 Vite 构建产物打包进 Android APK */
const config: CapacitorConfig = {
  appId: 'com.expensepack.agent',
  appName: 'ExpensePack Agent',
  webDir: 'dist',
  android: {
    // 允许 WebView 加载本地与混合内容，便于 Demo 调试
    allowMixedContent: true,
  },
}

export default config
