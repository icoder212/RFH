import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function Eyebrow({ children, className, tone = 'clay' }: { children: ReactNode; className?: string; tone?: 'clay' | 'light' }) {
  return (
    <p
      className={cn(
        'mb-3 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em]',
        tone === 'clay' ? 'text-clay-700' : 'text-sun-300',
        className,
      )}
    >
      <span aria-hidden className={cn('h-px w-6', tone === 'clay' ? 'bg-clay-400' : 'bg-sun-300')} />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  className,
  as: Tag = 'h2',
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  className?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag className="text-3xl font-semibold sm:text-4xl">{title}</Tag>
      {intro && <div className="mt-4 text-lg text-muted">{intro}</div>}
    </div>
  )
}
