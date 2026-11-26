import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, Copy, HandHeart, Handshake, Mail, MessageCircleQuestion, Users, type LucideIcon } from 'lucide-react'
import { site } from '../config/site'
import { cn } from '../lib/cn'
import type { Reason } from './form/ContactForm'
import { AnchorButton, Button } from './ui/Button'

/**
 * Shown on the Contact page instead of the form while help@ is a forwarding address only
 * (site.mailboxReady === false). Each option opens the visitor's email app with helpful prompts.
 */

interface Option {
  reason: Reason
  icon: LucideIcon
  title: string
  description: string
  subject: string
  prompts: string[]
}

const options: Option[] = [
  {
    reason: 'help',
    icon: HandHeart,
    title: 'I need some help',
    description: 'For myself, or my household',
    subject: 'I need some help',
    prompts: [
      "What's going on:",
      'What would help most:',
      'Best and safest way to reply (email or phone, and good times):',
      'Town or area (optional):',
    ],
  },
  {
    reason: 'refer',
    icon: Users,
    title: "I'm worried about someone",
    description: 'A friend, relative, neighbour or student',
    subject: "I'm worried about someone",
    prompts: [
      "What's happening (please don't include their name or contact details unless they've agreed):",
      "Do they know I'm getting in touch? (yes / no / not sure):",
      'Best way to reply to me:',
    ],
  },
  {
    reason: 'offer',
    icon: Handshake,
    title: "I'd like to offer help",
    description: 'Time, skills or spare items',
    subject: "I'd like to offer help",
    prompts: [
      'How I would like to help (time, skills, spare items, local knowledge):',
      'Town or area:',
      'Would I like to stay anonymous to the person I help? (yes / no):',
      'A little about me:',
    ],
  },
  {
    reason: 'other',
    icon: MessageCircleQuestion,
    title: 'Something else',
    description: 'A question, idea or suggestion',
    subject: 'A question',
    prompts: ['My question or idea:'],
  },
]

function mailto(o?: Option) {
  if (!o) return `mailto:${site.email}?subject=${encodeURIComponent(`${site.name}: getting in touch`)}`
  const body = ['Hi,', '', ...o.prompts.flatMap((p) => [p, '', '']), ''].join('\r\n')
  return `mailto:${site.email}?subject=${encodeURIComponent(`${site.name}: ${o.subject}`)}&body=${encodeURIComponent(body)}`
}

export function EmailContact({ defaultReason }: { defaultReason: Reason | '' }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      /* clipboard unavailable: the address is shown in full anyway */
    }
  }

  return (
    <div className="grid gap-10">
      <div>
        <h2 className="text-3xl font-semibold">Email me</h2>
        <p className="mt-2 text-lg text-muted">
          The best way to reach me is by email. Every message is read by me personally.
        </p>
        <div className="mt-6 rounded-3xl bg-sand-50 p-4 ring-1 ring-sand-200 sm:p-6">
          <p className="flex items-center gap-2 text-sm font-bold text-muted">
            <Mail aria-hidden className="h-4 w-4 text-clay-600" /> Email address
          </p>
          <p className="mt-1 font-display text-[1.15rem] font-semibold text-pine-900 [overflow-wrap:anywhere] min-[400px]:text-2xl sm:text-3xl">
            {site.email.split('@')[0]}@<wbr />
            {site.email.split('@')[1]}
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <AnchorButton href={mailto()} variant="accent" size="lg" className="sm:whitespace-nowrap">
              Write an email <ArrowRight aria-hidden className="h-5 w-5" />
            </AnchorButton>
            <Button type="button" variant="secondary" size="lg" onClick={copy} className="sm:whitespace-nowrap">
              {copied ? <Check aria-hidden className="h-5 w-5" /> : <Copy aria-hidden className="h-5 w-5" />}
              {copied ? 'Address copied' : 'Copy address'}
            </Button>
          </div>
          <p className="sr-only" aria-live="polite">
            {copied ? 'Email address copied' : ''}
          </p>
        </div>
      </div>

      <div>
        <h3 className="font-sans text-lg font-extrabold text-pine-900">Or choose what it&rsquo;s about</h3>
        <p className="mt-1 text-muted">I&rsquo;ll start the email for you, with a few prompts to fill in.</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {options.map((o) => {
            const Icon = o.icon
            const selected = o.reason === defaultReason
            return (
              <li key={o.reason}>
                <a
                  href={mailto(o)}
                  className={cn(
                    'group flex h-full items-start gap-3 rounded-3xl bg-white p-5 no-underline ring-1 transition hover:ring-pine-300',
                    selected ? 'bg-pine-50 ring-2 ring-pine-600' : 'ring-sand-300',
                  )}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-clay-50 text-clay-700">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold text-pine-900">{o.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{o.description}</span>
                  </span>
                  <ArrowRight aria-hidden className="mt-1 h-4 w-4 shrink-0 text-clay-600 transition-transform group-hover:translate-x-0.5" />
                  <span className="sr-only">(opens your email app)</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="rounded-3xl bg-pine-50 p-6 ring-1 ring-pine-100">
        <h3 className="font-sans text-lg font-extrabold text-pine-900">Helpful things to include</h3>
        <ul className="mt-3 grid gap-2 text-ink/90">
          {[
            'What is going on, and what would help most',
            'How and when it is safe to reply. Tell me if I should not phone or leave messages.',
            'Your town or area, so I can find local support. There is no need for your full address.',
            'Please do not send bank details, passwords or detailed medical information.',
          ].map((t) => (
            <li key={t} className="flex items-start gap-2.5">
              <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-pine-600" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-3 text-sm text-muted">
        <p>
          <strong className="text-pine-900">Worried someone might read your emails?</strong> You could set up a new,
          free email account just for this. I&rsquo;ll only reply to the address you write from.
        </p>
        <p>
          By emailing, you agree to me using what you send to reply and help, as explained in the{' '}
          <Link to="/privacy" className="font-bold text-pine-700">
            privacy notice
          </Link>
          . This service is for adults aged 18 and over. Under 18? Contact{' '}
          <a href="https://www.childline.org.uk" target="_blank" rel="noopener noreferrer" className="font-bold text-pine-700">
            Childline
          </a>{' '}
          free on 0800 1111.
        </p>
      </div>
    </div>
  )
}
