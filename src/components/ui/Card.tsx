import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

/** 卡片容器（工作台四区统一圆角 / 边框 / 阴影） */
export function Card({ children, className = '', onClick }: CardProps) {
  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') onClick()
            }
          : undefined
      }
      className={`panel-card ${onClick ? 'cursor-pointer transition-shadow hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)]' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

/** 面板标题区（统一间距） */
export function PanelHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <div className="panel-header">
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold text-text-primary">{title}</h3>
        {subtitle && (
          <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  )
}

/** 面板内列表项 */
export function PanelListItem({
  children,
  className = '',
  onClick,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
}) {
  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') onClick()
            }
          : undefined
      }
      className={`panel-list-item ${onClick ? 'cursor-pointer hover:border-[#d1d1d6]' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
