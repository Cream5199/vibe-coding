import type { BadgeTone } from './badgeUtils'

interface BadgeProps {
  children: React.ReactNode
  tone?: BadgeTone
}

const toneStyles: Record<BadgeTone, string> = {
  neutral: 'bg-[#f2f2f7] text-text-secondary',
  accent: 'bg-accent-soft text-accent',
  success: 'bg-success-soft text-success',
  warning: 'bg-warning-soft text-warning',
  risk: 'bg-risk-soft text-risk',
}

/** 状态标签（低饱和、小巧） */
export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-px text-[11px] font-medium leading-5 ${toneStyles[tone]}`}
    >
      {children}
    </span>
  )
}
