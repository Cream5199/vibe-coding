import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

interface AppShellProps {
  title?: string
  subtitle?: string
  showBack?: boolean
  backTo?: string
  action?: ReactNode
  compact?: boolean
  children: ReactNode
}

/** 应用外壳 */
export function AppShell({
  title,
  subtitle,
  showBack = false,
  backTo = '/',
  action,
  compact = false,
  children,
}: AppShellProps) {
  const navigate = useNavigate()

  return (
    <div
      className={`flex flex-col bg-page-bg ${
        compact ? 'h-full overflow-hidden' : 'min-h-full'
      }`}
    >
      <header
        className={`shrink-0 border-b border-border/60 bg-page-bg/80 backdrop-blur-xl ${
          compact ? 'z-20' : 'sticky top-0 z-20'
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center gap-3 px-4 sm:px-6 ${
            compact ? 'py-3' : 'py-4'
          }`}
        >
          {showBack && (
            <button type="button" onClick={() => navigate(backTo)} className="back-btn">
              ← 返回
            </button>
          )}
          <div className="min-w-0 flex-1">
            {title && (
              <h1
                className={`text-title truncate tracking-tight ${
                  compact ? 'text-base sm:text-[1.0625rem]' : 'text-lg sm:text-xl'
                }`}
              >
                {title}
              </h1>
            )}
            {subtitle && (
              <p
                className={`truncate text-muted ${
                  compact ? 'mt-0 text-xs' : 'mt-0.5 text-sm'
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
          {action}
        </div>
      </header>
      <main
        className={`mx-auto flex w-full max-w-6xl flex-1 flex-col ${
          compact
            ? 'min-h-0 overflow-hidden px-4 py-3 sm:px-6'
            : 'px-4 py-6 sm:px-6 sm:py-8'
        }`}
      >
        {children}
      </main>
    </div>
  )
}
