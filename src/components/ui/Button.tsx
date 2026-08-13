import type { AnchorHTMLAttributes, ReactNode } from 'react'

import { cn } from '../../lib/cn'
import { handleInternalNavigation } from '../../lib/navigation'

type ButtonVariant = 'primary' | 'secondary'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  variant?: ButtonVariant
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-[#FACC15]/70 bg-[#FACC15] text-[#080808] shadow-[0_0_30px_rgba(250,204,21,0.28)] hover:bg-[#FDE047]',
  secondary:
    'border-white/12 bg-white/[0.04] text-white hover:border-[#FACC15]/50 hover:bg-[#FACC15]/10',
}

export function Button({
  children,
  className,
  variant = 'primary',
  href,
  onClick,
  ...props
}: ButtonProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event)

        if (!event.defaultPrevented && href) {
          handleInternalNavigation(event, href)
        }
      }}
      className={cn(
        'inline-flex min-h-12 items-center justify-center rounded-full border px-6 text-sm font-semibold transition duration-200',
        'focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:ring-offset-2 focus:ring-offset-[#050816]',
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
