import { promises } from '../data/content'
import { cn } from '../lib/cn'

export function Promises({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const dark = tone === 'dark'
  return (
    <ul className={cn('grid gap-5 sm:grid-cols-2 lg:grid-cols-3', className)}>
      {promises.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className={cn(
            'rounded-3xl p-6',
            dark ? 'bg-white/[0.06] ring-1 ring-white/10' : 'bg-white shadow-soft ring-1 ring-sand-200',
          )}
        >
          <Icon aria-hidden className={cn('h-7 w-7', dark ? 'text-sun-300' : 'text-clay-600')} />
          <h3 className={cn('mt-4 font-sans text-lg font-extrabold', dark ? 'text-white' : 'text-pine-900')}>
            {title}
          </h3>
          <p className={cn('mt-2', dark ? 'text-pine-100' : 'text-muted')}>{text}</p>
        </li>
      ))}
    </ul>
  )
}
