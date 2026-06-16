import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'md' | 'sm'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white hover:bg-[#4a6a85] active:bg-[#3d586f] shadow-sm',
  secondary:
    'bg-card text-text-primary border border-border hover:bg-[#fafafa] active:bg-[#f5f5f5]',
  ghost: 'bg-transparent text-text-secondary hover:bg-black/[0.04] active:bg-black/[0.06]',
}

const sizeStyles: Record<ButtonSize, string> = {
  md: 'rounded-xl px-4 py-2.5 text-sm',
  sm: 'rounded-lg px-2.5 py-1.5 text-xs',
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
      className={`inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
