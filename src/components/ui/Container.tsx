import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

const sizes = {
  narrow: 'max-w-3xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
}

export function Container({
  children,
  className,
  size = 'default',
}: {
  children: ReactNode
  className?: string
  size?: keyof typeof sizes
}) {
  return <div className={cn('mx-auto w-full px-5 sm:px-8', sizes[size], className)}>{children}</div>
}
