import { Link } from 'react-router'
import { ArrowRight, CircleCheck, CircleX, MessageCircleHeart } from 'lucide-react'
import { Callout } from '../components/Callout'
import { Faq, type FaqItem } from '../components/Faq'
import { PageHeader } from '../components/PageHeader'
import { UrgentHelp } from '../components/UrgentHelp'
import { ButtonLink } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { site } from '../config/site'
import { helpAreas, steps } from '../data/content'
import { photos } from '../data/photos'
import { useDocumentMeta } from '../lib/useDocumentMeta'

const afterContact = [
  `I'll read your message myself and reply within ${site.responseTime}, in the way you've told me is safe.`,
  `I may ask a few gentle questions so I understand what would help. You only share what you're comfortable with.`,
  'Together we agree a plan. That might be help from me, from a trusted helper, or from a specialist organisation.',
  'If a helper is involved, they only learn what you agree to share. You can say no at any point.',
]

const cannot = [
  'Respond to emergencies. Please call 999, or use the urgent contacts on this page.',
  'Give professional legal, medical, financial or debt advice. I can connect you with free, qualified advisers who can.',
  'Give immigration advice. By law, only regulated advisers can do this, so I’ll point you to one.',
  'Give or lend money, or help with anything unlawful.',
  'Support under-18s directly. If you’re under 18, Childline is there for you, free, on 0800 1111.',
]

const faqs: FaqItem[] = [
  {
    q: 'Is it really free?',
    text: `Yes, completely. There are no fees, no donations and no hidden catch, and there never will be. If anyone ever asks you for money in the name of ${site.name}, it's a scam.`,
    a: (
      <p>
        Yes. Completely. There are no fees, no donations and no hidden catch, and there never will be. If anyone ever
        asks you for money in the name of {site.name}, it&rsquo;s a scam. Please <Link to="/staying-safe">read how to stay safe</Link>.
      </p>
    ),
  },
  {
    q: 'Do I have to give my real name?',
    text: 'No. A first name or a nickname is fine. I just need a safe way to reply to you, such as an email address or phone number.',
    a: (
      <p>
        No. A first name or a nickname is fine. I just need a safe way to reply to you, such as an email address or
        phone number.
      </p>
    ),
  },
  {
    q: 'Will anyone else know I got in touch?',
    text: "No, not without your permission. Your message is private, and I only share details with a helper or organisation if you agree. The one exception: if I believe someone is at serious risk of harm, I may need to contact the emergency services. Where it's safe, I'll always try to talk to you first.",
    a: (
      <>
        <p>
          No, not without your permission. Your message is private. I will only share details with a helper or
          organisation if you agree.
        </p>
        <p>
          The one exception: if I believe someone is at serious risk of harm, I may need to contact the emergency
          services. Where it&rsquo;s safe, I&rsquo;ll always try to talk to you first. See the{' '}
          <Link to="/privacy">privacy notice</Link> for details.
        </p>
      </>
    ),
  },
  {
    q: 'Do I have to be in a crisis to get in touch?',
    text: "Not at all. Many people get in touch about small things that feel big, or simply because they don't know where to start. Getting help early often stops things getting worse.",
    a: (
      <p>
        Not at all. Many people get in touch about small things that feel big, or simply because they don&rsquo;t
        know where to start. Getting help early often stops things getting worse.
      </p>
    ),
  },
  {
    q: 'I live in Scotland, Wales or Northern Ireland. Can you still help?',
    text: "Yes, I welcome messages from anywhere in the UK. Some services and rules are different in each nation, so I'll make sure you're pointed to the right ones for where you live.",
    a: (
      <p>
        Yes, I welcome messages from anywhere in the UK. Some services and rules are different in each nation, so
        I&rsquo;ll make sure you&rsquo;re pointed to the right ones for where you live.
      </p>
    ),
  },
  {
    q: 'Can you guarantee you can help?',
    text: "I can't promise to solve everything, and I'll always be honest with you. But I promise to read your message, take it seriously and do my best to find a way forward, even if that's connecting you with someone better placed to help.",
    a: (
      <p>
        I can&rsquo;t promise to solve everything, and I&rsquo;ll always be honest with you. But I promise to read
        your message, take it seriously and do my best to find a way forward, even if that&rsquo;s connecting you
        with someone better placed to help.
      </p>
    ),
  },
]

export default function GetHelp() {
  useDocumentMeta({
    title: 'Get help',
    path: '/get-help',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.text },
        })),
      },
    ],
    description: `Free, private, judgement-free help for anyone in the UK going through a hard time. Tell ${site.name} what's going on and get a personal reply.`,
  })

  return (
    <>
      <PageHeader
        eyebrow="Get help"
        title="Asking for help takes courage. I'm glad you're here."
        intro="Whatever you're going through, you can tell me about it. There's no judgement and no cost, and you stay in control."
        photo={photos.teaChat}
        photoChip="A chat, not a form"
        photoIcon={MessageCircleHeart}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink to="/contact?reason=help" variant="accent" size="lg">
            Send a message <ArrowRight aria-hidden className="h-5 w-5" />
          </ButtonLink>
          <ButtonLink to="/resources" variant="secondary" size="lg">
            Find a support service
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="py-20">
        <Container size="wide">
          <SectionHeading eyebrow="What I can help with" title="Some of the ways I can help" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helpAreas.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-clay-50 text-clay-700">
                  <Icon aria-hidden className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-sans text-lg font-extrabold">{title}</h3>
                  <p className="mt-1 text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg text-muted">
            Not on the list? <Link to="/contact?reason=help" className="font-bold text-pine-700">Get in touch anyway</Link>. If I can&rsquo;t help, I&rsquo;ll try to find someone who can.
          </p>
        </Container>
      </section>

      <section className="bg-sand-100 py-20">
        <Container size="wide" className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="How it works" title="Three simple steps" />
            <ol className="mt-10 grid gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pine-800 font-display text-xl font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{s.title}</h3>
                    <p className="mt-1 text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[2.5rem] bg-white p-8 shadow-soft ring-1 ring-sand-200 sm:p-10">
            <h2 className="text-2xl font-semibold">What happens after you get in touch</h2>
            <ul className="mt-6 grid gap-4">
              {afterContact.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CircleCheck aria-hidden className="mt-1 h-5 w-5 shrink-0 text-pine-500" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="Being honest"
            title="What I can't do"
            intro="I'd rather be upfront than let you down. In these situations, I'll help you find the right people."
          />
          <ul className="mt-8 grid gap-4">
            {cannot.map((t) => (
              <li key={t} className="flex items-start gap-3 text-lg">
                <CircleX aria-hidden className="mt-1 h-5 w-5 shrink-0 text-clay-600" />
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pb-20">
        <Container size="wide">
          <div className="rounded-[2.5rem] bg-pine-900 p-8 text-white sm:p-12">
            <h2 className="text-3xl font-semibold text-white">If you need help right now</h2>
            <p className="mt-2 text-pine-100">These free services are open now and can help straight away.</p>
            <UrgentHelp tone="dark" className="mt-8" />
          </div>
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          <SectionHeading eyebrow="Questions" title="Things people often ask" />
          <div className="mt-10">
            <Faq items={faqs} />
          </div>
          <Callout className="mt-8" title="Ready when you are">
            <p>
              <Link to="/contact?reason=help">Send a message</Link> whenever you feel ready. There&rsquo;s no rush.
            </p>
          </Callout>
        </Container>
      </section>
    </>
  )
}
