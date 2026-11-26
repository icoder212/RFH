import { ArrowRight, CircleCheck, Heart, MessageCircle, ShieldAlert, UserCheck } from 'lucide-react'
import { Callout } from '../components/Callout'
import { PageHeader } from '../components/PageHeader'
import { ButtonLink } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { site } from '../config/site'
import { photos } from '../data/photos'
import { useDocumentMeta } from '../lib/useDocumentMeta'

const signs = [
  'They seem withdrawn, or have stopped doing things they used to enjoy',
  'They mention money worries, or skip meals or heating to save money',
  'Letters and bills are piling up unopened',
  'Their home seems cold, or they are short of essentials',
  'A student who seems isolated, stressed or is struggling to cope',
  'An older neighbour who rarely has visitors',
]

const tips = [
  { title: 'Choose a quiet moment', text: 'Somewhere private, without rushing. A walk or a cup of tea can make it easier.' },
  { title: 'Keep it simple', text: '"I’ve noticed you seem a bit down lately. Is everything OK?" is a great start.' },
  { title: 'Listen more than you talk', text: 'You don’t need to fix anything. Feeling heard is often the first step.' },
  { title: 'Offer, don’t push', text: `Let them know ${site.name} is here, and offer to help them get in touch.` },
]

export default function Refer() {
  useDocumentMeta({
    title: 'Worried about someone?',
    path: '/refer',
    description: `Know someone in the UK who is struggling? Get in touch with ${site.name} on their behalf, safely and privately.`,
  })

  return (
    <>
      <PageHeader
        eyebrow="Refer someone"
        title="Worried about someone?"
        intro="Sometimes the people who most need help find it hardest to ask. If you know someone who is struggling, such as a neighbour, friend, relative, classmate or colleague, you can get in touch on their behalf."
        photo={photos.talking}
        photoChip="Look out for each other"
        photoIcon={Heart}
      >
        <ButtonLink to="/contact?reason=refer" variant="accent" size="lg">
          Tell me about someone <ArrowRight aria-hidden className="h-5 w-5" />
        </ButtonLink>
      </PageHeader>

      <section className="py-20">
        <Container size="wide" className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Before you get in touch" title="Please ask them first, if you can" />
            <div className="mt-6 grid gap-5 text-lg">
              <p className="flex gap-4">
                <UserCheck aria-hidden className="mt-1 h-6 w-6 shrink-0 text-pine-600" />
                <span>
                  Where possible, talk to the person first and ask if they&rsquo;re happy for you to share their
                  details. People have a right to choose who knows about their situation.
                </span>
              </p>
              <p className="flex gap-4">
                <MessageCircle aria-hidden className="mt-1 h-6 w-6 shrink-0 text-pine-600" />
                <span>
                  If they&rsquo;d rather you didn&rsquo;t, or you&rsquo;re not sure, you can still get in touch for
                  ideas on how to help them. Just describe the situation without names or contact details.
                </span>
              </p>
              <p className="flex gap-4">
                <ShieldAlert aria-hidden className="mt-1 h-6 w-6 shrink-0 text-clay-600" />
                <span>
                  If you think someone is in immediate danger, <strong>call 999 now</strong>. Don&rsquo;t wait for a
                  reply from me.
                </span>
              </p>
            </div>
          </div>
          <div className="rounded-[2.5rem] bg-white p-8 shadow-soft ring-1 ring-sand-200 sm:p-10">
            <h2 className="text-2xl font-semibold">Signs someone might be struggling</h2>
            <p className="mt-2 text-muted">Everyone is different, but you might notice that:</p>
            <ul className="mt-6 grid gap-3">
              {signs.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <CircleCheck aria-hidden className="mt-1 h-5 w-5 shrink-0 text-clay-600" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-sand-100 py-20">
        <Container size="wide">
          <SectionHeading
            eyebrow="Starting the conversation"
            title="How to gently offer help"
            intro="It can feel awkward, but reaching out shows you care. Here are a few things that help."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tips.map((t, i) => (
              <li key={t.title} className="rounded-4xl bg-white p-7 shadow-soft ring-1 ring-sand-200">
                <span className="font-display text-4xl font-semibold text-clay-400">0{i + 1}</span>
                <h3 className="mt-3 font-sans text-lg font-extrabold">{t.title}</h3>
                <p className="mt-2 text-muted">{t.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Safeguarding" title="If you think someone is at risk of harm" />
          <div className="mt-8 grid gap-4">
            <Callout tone="warning" title="In immediate danger">
              <p>
                Call <a href="tel:999">999</a> straight away.
              </p>
            </Callout>
            <Callout title="Worried an adult is being abused or neglected">
              <p>
                Contact the adult social care team at the local council where they live. You can find your council on{' '}
                <a href="https://www.gov.uk/find-local-council" target="_blank" rel="noopener noreferrer">
                  GOV.UK
                </a>
                . You can also call the police on 101 if it isn&rsquo;t an emergency.
              </p>
            </Callout>
            <Callout title="Worried about a child">
              <p>
                Contact the local council&rsquo;s children&rsquo;s services, or call the NSPCC helpline on{' '}
                <a href="tel:08088005000">0808 800 5000</a> for advice.
              </p>
            </Callout>
          </div>
          <div className="mt-12 flex flex-col items-start gap-4 rounded-[2.5rem] bg-pine-800 p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="text-2xl font-semibold text-white">Ready to tell me about them?</h2>
              <p className="mt-1 text-pine-100">It only takes a few minutes. I&rsquo;ll reply within {site.responseTime}.</p>
            </div>
            <ButtonLink to="/contact?reason=refer" variant="light" size="lg">
              Refer someone
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
