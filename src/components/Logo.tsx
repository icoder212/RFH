import { Link } from 'react-router'
import { site } from '../config/site'
import { cn } from '../lib/cn'

/** Two halves of a heart meeting: someone who needs help, and someone who can. */
export function LogoMark({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn('h-10 w-10 shrink-0', className)}>
      <rect width="48" height="48" rx="14" fill={tone === 'dark' ? '#1e433d' : '#ffffff'} />
      <path
        d="M23 36.5C14.2 30.4 9.5 25.6 9.5 19.2c0-4.3 3.2-7.4 7.1-7.4 2.6 0 4.8 1.3 6.4 3.6Z"
        fill={tone === 'dark' ? '#aed4ca' : '#357c6f'}
      />
      <path
        d="M25.4 35.6c8.6-6 13.1-10.7 13.1-17 0-4.3-3.2-7.4-7.1-7.4-2.6 0-4.8 1.3-6 3.4Z"
        fill="#e3784e"
      />
    </svg>
  )
}

export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const [first, ...rest] = site.name.split(' ')
  return (
    <Link
      to="/"
      className={cn('group inline-flex shrink-0 items-center gap-3 rounded-xl no-underline', className)}
      aria-label={`${site.name}, home`}
    >
      <LogoMark tone={tone} className="transition-transform duration-300 group-hover:-rotate-6" />
      <span
        className={cn(
          'whitespace-nowrap font-display text-xl font-semibold leading-none tracking-tight sm:text-[1.4rem]',
          tone === 'dark' ? 'text-pine-900' : 'text-white',
        )}
        style={{ fontVariationSettings: '"SOFT" 100' }}
      >
        {first} <span className={tone === 'dark' ? 'text-clay-600' : 'text-clay-300'}>{rest.join(' ')}</span>
      </span>
    </Link>
  )
}
