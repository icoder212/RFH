import type { ReactNode } from 'react'
import { Info, TriangleAlert } from 'lucide-react'
import { cn } from '../lib/cn'

export function Callout({
  title,
  children,
  tone = 'info',
  className,
}: {
  title?: string
  children: ReactNode
  tone?: 'info' | 'warning'
  className?: string
}) {
  const Icon = tone === 'warning' ? TriangleAlert : Info
  return (
    <div
      className={cn(
        'flex gap-4 rounded-3xl p-6',
        tone === 'warning' ? 'bg-clay-50 ring-1 ring-clay-200' : 'bg-pine-50 ring-1 ring-pine-100',
        className,
      )}
    >
      <Icon aria-hidden className={cn('mt-0.5 h-6 w-6 shrink-0', tone === 'warning' ? 'text-clay-700' : 'text-pine-700')} />
      <div className="[&_a]:font-bold [&_a]:text-pine-800 [&_p+p]:mt-2">
        {title && <p className="font-extrabold text-pine-900">{title}</p>}
        <div className={cn(title && 'mt-1', 'text-ink/90')}>{children}</div>
      </div>
    </div>
  )
}
