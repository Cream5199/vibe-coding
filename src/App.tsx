import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ToastProvider } from './components/ui/Toast'
import { HomePage } from './pages/HomePage'
import { WorkbenchPage } from './pages/WorkbenchPage'

/** 路由入口 */
export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <div className="min-h-full">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/workbench/:id" element={<WorkbenchPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </ToastProvider>
    </BrowserRouter>
  )
}
