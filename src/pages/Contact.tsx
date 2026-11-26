import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { CircleCheck, Clock, Mail, ShieldCheck } from 'lucide-react'
import { EmailContact } from '../components/EmailContact'
import { ContactForm, type Reason } from '../components/form/ContactForm'
import { PageHeader } from '../components/PageHeader'
import { UrgentHelp } from '../components/UrgentHelp'
import { ButtonLink } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { site } from '../config/site'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { useHydrated } from '../lib/useHydrated'

const validReasons: Reason[] = ['help', 'refer', 'offer', 'other']

const thanks: Record<Reason, { title: string; text: string }> = {
  help: {
    title: 'Thank you for reaching out',
    text: `That took courage. I'll read your message personally and reply within ${site.responseTime}, in the way you asked.`,
  },
  refer: {
    title: 'Thank you for looking out for someone',
    text: `Caring enough to reach out makes a real difference. I'll be in touch within ${site.responseTime}.`,
  },
  offer: {
    title: 'Thank you for offering to help',
    text: `Kind people like you make this possible. I'll be in touch within ${site.responseTime} to have a chat.`,
  },
  other: {
    title: 'Thank you for your message',
    text: `I'll get back to you within ${site.responseTime}.`,
  },
}

export default function Contact() {
  const [params] = useSearchParams()
  const hydrated = useHydrated()
  const reasonParam = (hydrated ? params.get('reason') : null) as Reason | null
  const defaultReason = reasonParam && validReasons.includes(reasonParam) ? reasonParam : ''
  const [sent, setSent] = useState<Reason | null>(null)

  useDocumentMeta({
    title: sent ? 'Message sent' : 'Contact',
    path: '/contact',
    description: `Get in touch with ${site.name}: ask for help, tell me about someone who's struggling, or offer your help. Free, private and personal.`,
  })

  if (sent) {
    const t = thanks[sent]
    return (
      <section className="py-20">
        <Container size="narrow">
          <div className="rounded-[2.5rem] bg-white p-8 text-center shadow-lift ring-1 ring-sand-200 sm:p-14" role="status">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pine-100 text-pine-700">
              <CircleCheck aria-hidden className="h-9 w-9" />
            </span>
            <h1 className="mt-6 text-4xl font-semibold">{t.title}</h1>
            <p className="mx-auto mt-4 max-w-lg text-lg text-muted">{t.text}</p>
            <p className="mx-auto mt-4 max-w-lg text-sm text-muted">
              If you don&rsquo;t hear back, please check your spam folder, or email{' '}
              <a href={`mailto:${site.email}`} className="font-bold text-pine-700">
                {site.email}
              </a>
              .
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink to="/resources" variant="primary">
                Browse UK support
              </ButtonLink>
              <ButtonLink to="/blog" variant="secondary">
                Read the guides
              </ButtonLink>
            </div>
          </div>
          {sent !== 'offer' && (
            <div className="mt-12">
              <h2 className="text-2xl font-semibold">If things get worse before I reply</h2>
              <p className="mt-2 text-muted">Please don&rsquo;t wait. These free services can help right now.</p>
              <UrgentHelp className="mt-6 lg:grid-cols-2" />
            </div>
          )}
        </Container>
      </section>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        intro="Whether you need help, are worried about someone, or want to offer your help, this is the place to start. Every message is read by me personally."
      />
      <section className="py-16">
        <Container size="wide" className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-[2.5rem] bg-white p-6 shadow-soft ring-1 ring-sand-200 sm:p-10">
            {site.mailboxReady ? (
              <ContactForm
                defaultReason={defaultReason}
                onSuccess={(r) => {
                  setSent(r)
                  window.scrollTo({ top: 0 })
                }}
              />
            ) : (
              <EmailContact defaultReason={defaultReason} />
            )}
          </div>

          <aside className="grid content-start gap-6">
            <div className="rounded-4xl bg-clay-50 p-7 ring-1 ring-clay-200">
              <h2 className="font-sans text-lg font-extrabold text-clay-800">Is this an emergency?</h2>
              <p className="mt-2">
                Messages aren&rsquo;t monitored around the clock. If you&rsquo;re in danger, call{' '}
                <a href="tel:999" className="font-extrabold text-clay-800">999</a>. To talk to someone now, call
                Samaritans free on{' '}
                <a href="tel:116123" className="font-extrabold text-clay-800">116 123</a>.
              </p>
            </div>
            <div className="rounded-4xl bg-white p-7 shadow-soft ring-1 ring-sand-200">
              <ul className="grid gap-5">
                <li className="flex gap-4">
                  <Clock aria-hidden className="mt-1 h-5 w-5 shrink-0 text-pine-600" />
                  <span>
                    <strong className="block text-pine-900">Reply within {site.responseTime}</strong>
                    <span className="text-muted">Often sooner. I&rsquo;ll always let you know if there&rsquo;s a delay.</span>
                  </span>
                </li>
                <li className="flex gap-4">
                  <ShieldCheck aria-hidden className="mt-1 h-5 w-5 shrink-0 text-pine-600" />
                  <span>
                    <strong className="block text-pine-900">Private and secure</strong>
                    <span className="text-muted">
                      Only used to help you. Never sold. <Link to="/privacy" className="font-bold text-pine-700">Privacy notice</Link>
                    </span>
                  </span>
                </li>
                {site.mailboxReady && (
                  <li className="flex gap-4">
                    <Mail aria-hidden className="mt-1 h-5 w-5 shrink-0 text-pine-600" />
                    <span>
                      <strong className="block text-pine-900">Prefer email?</strong>
                      <a href={`mailto:${site.email}`} className="font-bold text-pine-700">
                        {site.email}
                      </a>
                    </span>
                  </li>
                )}
              </ul>
            </div>
            <div className="rounded-4xl bg-pine-800 p-7 text-white">
              <h2 className="font-sans text-lg font-extrabold text-white">A quick safety note</h2>
              <p className="mt-2 text-pine-100">
                {site.mailboxReady ? (
                  <>
                    I&rsquo;ll only ever contact you from <strong className="text-white">{site.email}</strong> or the
                    number you gave me, and I will never ask for money or bank details.{' '}
                  </>
                ) : (
                  <>
                    I&rsquo;ll only ever reply to a message you&rsquo;ve sent me first, and I will never ask for money
                    or bank details.{' '}
                  </>
                )}
                <Link to="/staying-safe" className="font-bold text-sun-300">How I keep you safe</Link>
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  )
}
