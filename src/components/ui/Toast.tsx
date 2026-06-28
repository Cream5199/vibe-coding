import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { ToastContext } from './toastContext'
import { PHASE2_TOAST_MESSAGE } from './toastMessages'

/** Toast 全局容器 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null)

  const showToast = useCallback((msg: string = PHASE2_TOAST_MESSAGE) => {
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
          className="toast-bubble pointer-events-none fixed bottom-8 left-1/2 z-[100] max-w-[min(90vw,340px)] -translate-x-1/2 text-center"
        >
          {message}
        </div>
      )}
    </ToastContext.Provider>
  )
}
