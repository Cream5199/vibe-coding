import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PackageProvider } from './context/PackageProvider'
import { ToastProvider } from './components/ui/Toast'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { PrintPage } from './pages/PrintPage'
import { WorkbenchPage } from './pages/WorkbenchPage'

/** 路由入口 */
export default function App() {
  return (
    // HashRouter 在 Capacitor WebView 中比 BrowserRouter 更稳定
    <HashRouter>
      <ToastProvider>
        <PackageProvider>
          <div className="min-h-full">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/workbench/:id" element={<WorkbenchPage />} />
              <Route path="/print/:id" element={<PrintPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </PackageProvider>
      </ToastProvider>
    </HashRouter>
  )
}
