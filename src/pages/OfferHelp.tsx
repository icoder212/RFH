import { ArrowRight, Clock, EyeOff, Gift, HandHeart, Lightbulb, MapPin } from 'lucide-react'
import { Callout } from '../components/Callout'
import { PageHeader } from '../components/PageHeader'
import { ButtonLink } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { site } from '../config/site'
import { photos } from '../data/photos'
import { useDocumentMeta } from '../lib/useDocumentMeta'

const ways = [
  {
    icon: Clock,
    title: 'Your time',
    text: 'A regular friendly phone call, help with a weekly shop, or a hand with life admin.',
  },
  {
    icon: Lightbulb,
    title: 'Your skills',
    text: 'CV and job applications, filling in forms, basic tech help, cooking on a budget, or study support for students.',
  },
  {
    icon: Gift,
    title: 'Spare items',
    text: 'Things like a working laptop for a student, warm clothes, bedding, baby items or kitchen essentials, in good condition.',
  },
  {
    icon: MapPin,
    title: 'Local knowledge',
    text: 'Know about a great community pantry, warm space or support group near you? Tell me, so I can share it.',
  },
]

const process = [
  { title: 'Get in touch', text: 'Tell me a little about yourself, where you are and how you’d like to help.' },
  { title: 'Have a chat', text: 'We’ll talk about what you can offer, and what you’re comfortable with.' },
  {
    title: 'Simple checks',
    text: 'To keep everyone safe I may ask for ID and a reference, and for some kinds of help, a basic DBS check.',
  },
  { title: 'Matching', text: 'When someone needs what you’ve offered, I’ll ask you first. You can always say no.' },
]

const code = [
  'Treat everyone with kindness, respect and dignity, without judgement',
  'Keep anything you learn about the person you help private',
  'Never ask for, offer or accept money, gifts or loans',
  'Never share personal contact details, or meet in private, unless agreed through me',
  'Don’t use helping to promote religious, political or commercial views',
  'Respect boundaries, and tell me straight away if you have any concerns',
]

export default function OfferHelp() {
  useDocumentMeta({
    title: 'Offer your help',
    path: '/offer-help',
    description: `Want to help people going through a hard time in the UK? Offer your time, skills or spare items through ${site.name}, and stay anonymous if you prefer.`,
  })

  return (
    <>
      <PageHeader
        eyebrow="Offer help"
        title="Kindness, kept simple and safe"
        intro="Lots of people want to help but don't know how. If you'd like to offer your time, skills or spare items to someone who needs them, I'd love to hear from you."
        photo={photos.mug}
        photoChip="Small kindnesses add up"
        photoIcon={HandHeart}
      >
        <ButtonLink to="/contact?reason=offer" variant="accent" size="lg">
          Offer your help <ArrowRight aria-hidden className="h-5 w-5" />
        </ButtonLink>
      </PageHeader>

      <section className="py-20">
        <Container size="wide">
          <SectionHeading eyebrow="Ways to help" title="Small things can make a big difference" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ways.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-4xl bg-white p-7 shadow-soft ring-1 ring-sand-200">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pine-50 text-pine-700">
                  <Icon aria-hidden className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-sans text-xl font-extrabold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-pine-900 py-20 text-white">
        <Container size="wide" className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-sun-300">
              <EyeOff aria-hidden className="h-7 w-7" />
            </span>
            <h2 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">Help anonymously, if you prefer</h2>
          </div>
          <div className="grid gap-4 text-lg text-pine-100">
            <p>
              Many helpers prefer to stay in the background, and that&rsquo;s fine. You can choose to stay anonymous
              to the person you&rsquo;re helping. For example, I can pass on an item for you, or introduce you by
              first name only.
            </p>
            <p>
              <strong className="text-white">You&rsquo;ll never be anonymous to me.</strong> To keep everyone safe I
              need to know who every helper is. Your details are kept private and never shared without your
              permission.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container size="wide" className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="How it works" title="From first message to first match" />
            <ol className="mt-10 grid gap-7">
              {process.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-clay-600 font-display text-lg font-semibold text-white">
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
            <h2 className="text-2xl font-semibold">The helper promise</h2>
            <p className="mt-2 text-muted">Everyone who helps through {site.name} agrees to:</p>
            <ul className="mt-6 grid gap-3">
              {code.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-clay-500" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          <Callout title="Please don't offer money">
            <p>
              {site.name} doesn&rsquo;t accept financial donations. Helping is voluntary and unpaid, and helpers act
              in a personal capacity, not as employees or volunteers of a registered charity.
            </p>
          </Callout>
          <div className="mt-10 flex flex-col items-start gap-4 rounded-[2.5rem] bg-clay-600 p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="text-2xl font-semibold text-white">Ready to lend a hand?</h2>
              <p className="mt-1 text-clay-50">Tell me how you&rsquo;d like to help. Every offer is appreciated.</p>
            </div>
            <ButtonLink to="/contact?reason=offer" variant="light" size="lg">
              Offer help
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
