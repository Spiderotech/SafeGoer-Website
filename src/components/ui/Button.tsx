import type { AnchorHTMLAttributes, ReactNode } from 'react'

import { cn } from '../../lib/cn'

type ButtonVariant = 'primary' | 'secondary'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  variant?: ButtonVariant
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-[#3B82F6]/70 bg-[#2563EB] text-white shadow-[0_0_30px_rgba(37,99,235,0.35)] hover:bg-[#3B82F6]',
  secondary:
    'border-white/12 bg-white/[0.04] text-white hover:border-[#3B82F6]/50 hover:bg-[#2563EB]/10',
}

export function Button({
  children,
  className,
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(
        'inline-flex min-h-12 items-center justify-center rounded-full border px-6 text-sm font-semibold transition duration-200',
        'focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 focus:ring-offset-[#050816]',
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
