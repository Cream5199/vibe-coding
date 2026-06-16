import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { ToastContext } from './toastContext'
import { PHASE2_TOAST_MESSAGE } from './toastMessages'

/** Toast 全局容器 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null)

  const showToast = useCallback((msg = PHASE2_TOAST_MESSAGE) => {
    setMessage(msg)
  }, [])

  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(null), 2400)
    return () => window.clearTimeout(timer)
  }, [message])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-6 left-1/2 z-[100] max-w-[min(90vw,360px)] -translate-x-1/2 rounded-2xl border border-border bg-card px-4 py-3 text-center text-sm text-text-primary shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
        >
          {message}
        </div>
      )}
    </ToastContext.Provider>
  )
}
