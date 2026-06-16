import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

interface AppShellProps {
  title?: string
  subtitle?: string
  showBack?: boolean
  backTo?: string
  action?: ReactNode
  /** 工作台模式：更紧凑的页头，并占满视口高度 */
  compact?: boolean
  children: ReactNode
}

/** 应用外壳：统一页头与内容区 */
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
        className={`shrink-0 border-b border-border/80 bg-page-bg/90 backdrop-blur-md ${
          compact ? 'z-20' : 'sticky top-0 z-20'
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center gap-3 px-4 sm:px-6 ${
            compact ? 'py-2.5' : 'py-4'
          }`}
        >
          {showBack && (
            <button
              type="button"
              onClick={() => navigate(backTo)}
              className="shrink-0 rounded-lg px-2 py-1 text-sm text-accent hover:bg-accent-soft"
            >
              ← 返回
            </button>
          )}
          <div className="min-w-0 flex-1">
            {title && (
              <h1
                className={`truncate font-semibold tracking-tight text-text-primary ${
                  compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
                }`}
              >
                {title}
              </h1>
            )}
            {subtitle && (
              <p
                className={`truncate text-text-secondary ${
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
            : 'px-4 py-5 sm:px-6 sm:py-6'
        }`}
      >
        {children}
      </main>
    </div>
  )
}
