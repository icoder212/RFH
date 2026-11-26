import { MessageSquareText, Phone, Siren, Stethoscope } from 'lucide-react'
import { cn } from '../lib/cn'

const urgent = [
  {
    icon: Siren,
    name: 'Emergency',
    detail: 'If you or someone else is in immediate danger, or a life is at risk.',
    action: 'Call 999',
    href: 'tel:999',
  },
  {
    icon: Phone,
    name: 'Samaritans',
    detail: 'Talk to someone, any time, about anything. Free, 24 hours a day.',
    action: 'Call 116 123',
    href: 'tel:116123',
  },
  {
    icon: MessageSquareText,
    name: 'Shout',
    detail: `Free, confidential text support, 24/7, if you'd rather not talk.`,
    action: 'Text SHOUT to 85258',
    href: 'sms:85258?&body=SHOUT',
  },
  {
    icon: Stethoscope,
    name: 'NHS 111',
    detail: 'Urgent medical help or advice that is not life-threatening, including mental health.',
    action: 'Call 111',
    href: 'tel:111',
  },
]

export function UrgentHelp({ className, tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {urgent.map(({ icon: Icon, name, detail, action, href }) => (
        <div
          key={name}
          className={cn(
            'flex flex-col rounded-3xl p-5',
            dark ? 'bg-white/5 ring-1 ring-white/10' : 'bg-white shadow-soft ring-1 ring-sand-200',
          )}
        >
          <div className="flex items-center gap-3">
            <span
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-2xl',
                dark ? 'bg-clay-500/20 text-clay-200' : 'bg-clay-50 text-clay-700',
              )}
            >
              <Icon aria-hidden className="h-5 w-5" />
            </span>
            <h3 className={cn('font-sans text-lg font-extrabold', dark ? 'text-white' : 'text-pine-900')}>{name}</h3>
          </div>
          <p className={cn('mt-3 flex-1 text-[0.95rem]', dark ? 'text-pine-100' : 'text-muted')}>{detail}</p>
          <a
            href={href}
            className={cn(
              'mt-4 inline-flex items-center justify-center rounded-full px-4 py-2.5 text-center font-extrabold no-underline transition',
              dark ? 'bg-white text-pine-900 hover:bg-sand-100' : 'bg-pine-700 text-white hover:bg-pine-800',
            )}
          >
            {action}
          </a>
        </div>
      ))}
    </div>
  )
}
