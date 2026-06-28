import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'md' | 'sm'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-hover active:bg-[#3f5f78] shadow-[0_1px_2px_rgba(0,0,0,0.06)]',
  secondary:
    'bg-card text-text-body border border-border hover:bg-[#fafafa] hover:border-[#d8d8dc] active:bg-[#f5f5f5]',
  ghost:
    'bg-transparent text-text-secondary hover:bg-black/[0.04] hover:text-text-body active:bg-black/[0.06]',
  danger:
    'bg-risk text-white hover:opacity-90 active:opacity-85 shadow-[0_1px_2px_rgba(0,0,0,0.06)]',
}

const sizeStyles: Record<ButtonSize, string> = {
  md: 'rounded-[0.875rem] px-4 py-2.5 text-sm font-medium',
  sm: 'rounded-lg px-2.5 py-1.5 text-xs font-medium',
}

/** 通用按钮 */
export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-45 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
