import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'light' | 'outlineLight'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full text-center font-bold no-underline transition duration-200 ease-out ' +
  'disabled:cursor-not-allowed disabled:opacity-60 active:translate-y-px select-none'

const variants: Record<Variant, string> = {
  primary: 'bg-pine-700 text-white shadow-soft hover:bg-pine-800 hover:shadow-lift',
  accent: 'bg-clay-600 text-white shadow-soft hover:bg-clay-700 hover:shadow-lift',
  secondary: 'bg-white text-pine-800 ring-1 ring-inset ring-pine-200 hover:bg-pine-50 hover:ring-pine-300',
  ghost: 'text-pine-800 hover:bg-pine-50',
  light: 'bg-white text-pine-900 hover:bg-sand-100 shadow-soft',
  outlineLight: 'bg-transparent text-white ring-2 ring-inset ring-white/60 hover:bg-white/10',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-7 py-3.5 text-lg',
}

export function buttonStyles(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(base, variants[variant], sizes[size], className)
}

interface StyleProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

export function ButtonLink({ variant, size, className, ...props }: StyleProps & LinkProps) {
  return <Link className={buttonStyles(variant, size, className)} {...props} />
}

export function Button({ variant, size, className, ...props }: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={buttonStyles(variant, size, className)} {...props} />
}

export function AnchorButton({
  variant,
  size,
  className,
  ...props
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={buttonStyles(variant, size, className)} {...props} />
}
