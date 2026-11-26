import { Link } from 'react-router'
import { ArrowRight, CircleCheck, GraduationCap, MessageCircleHeart, Quote } from 'lucide-react'
import { HeroVisual } from '../components/HeroVisual'
import { PhotoCard } from '../components/PhotoCard'
import { PostCard } from '../components/PostCard'
import { Promises } from '../components/Promises'
import { UrgentHelp } from '../components/UrgentHelp'
import { WaysToConnect } from '../components/WaysToConnect'
import { ButtonLink } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Eyebrow, SectionHeading } from '../components/ui/SectionHeading'
import { site } from '../config/site'
import { audiences, helpAreas, steps } from '../data/content'
import { photos } from '../data/photos'
import { getPosts } from '../lib/blog'
import { organizationLd, websiteLd } from '../lib/structuredData'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function Home() {
  useDocumentMeta({ path: '/', jsonLd: [organizationLd(), websiteLd()] })
  const latest = getPosts().slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="bg-hero-glow pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="bg-grid-faint pointer-events-none absolute inset-0 -z-10" />
        <Container
          size="wide"
          className="relative grid grid-cols-1 items-center gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pb-20 xl:gap-10"
        >
          <div className="min-w-0">
            <Link
              to="/get-help"
              className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-white/80 py-1.5 pl-1.5 pr-4 text-sm no-underline shadow-soft ring-1 ring-sand-200 backdrop-blur transition hover:ring-pine-300"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pine-800 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-soft-ping absolute h-full w-full rounded-full bg-pine-300" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-pine-200" />
                </span>
                Free
              </span>
              <span className="truncate font-semibold text-pine-900">
                <span className="sm:hidden">Talk to a real person</span>
                <span className="hidden sm:inline">Real help from a real person, across the UK</span>
              </span>
              <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-clay-600 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <h1 className="mt-7 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.025em] sm:text-6xl xl:text-[4.5rem]">
              You don&rsquo;t have to face hard times{' '}
              <em
                className="bg-gradient-to-r from-clay-700 via-clay-600 to-clay-500 bg-clip-text pr-1 font-normal text-transparent"
                style={{ fontVariationSettings: '"SOFT" 100' }}
              >
                alone.
              </em>
            </h1>
            <p className="mt-7 max-w-xl text-xl leading-relaxed text-muted">
              Free, friendly help for anyone in the UK going through a difficult time, from everyday living costs to
              student life. Talk to a real person, in confidence. If I can&rsquo;t help directly, I&rsquo;ll connect
              you with someone who can.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink
                to="/get-help"
                variant="accent"
                size="lg"
                className="shadow-[0_10px_30px_-10px_rgb(201_74_38/0.6)] sm:whitespace-nowrap"
              >
                Ask for help <ArrowRight aria-hidden className="h-5 w-5" />
              </ButtonLink>
              <ButtonLink to="/refer" variant="secondary" size="lg" className="sm:whitespace-nowrap">
                I&rsquo;m worried about someone
              </ButtonLink>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[0.95rem] font-semibold text-pine-900">
              {['Always free', 'No judgement', 'Private & secure', 'Not linked to any organisation'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CircleCheck aria-hidden className="h-5 w-5 shrink-0 text-pine-500" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroVisual />
        </Container>

        {/* Honest numbers */}
        <Container size="wide" className="relative pb-14">
          <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white/70 shadow-soft ring-1 ring-sand-200 backdrop-blur lg:grid-cols-4">
            {[
              { value: '£0', label: 'Cost to you, now and always' },
              { value: '100%', label: 'Of messages read by a real person' },
              { value: '0', label: 'Cookies, adverts or trackers' },
              { value: '4', label: 'UK nations, one place to start' },
            ].map((s, i) => (
              <div
                key={s.label}
                className={[
                  'flex flex-col-reverse gap-1 px-6 py-6 text-center',
                  i % 2 === 1 ? 'border-l border-sand-200' : '',
                  i >= 2 ? 'border-t border-sand-200 lg:border-t-0' : '',
                  i === 2 ? 'lg:border-l' : '',
                ].join(' ')}
              >
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-4xl font-semibold text-pine-900 sm:text-[2.6rem]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Urgent help */}
      <section aria-labelledby="urgent-title" className="bg-pine-900 py-14 text-white">
        <Container size="wide">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <h2 id="urgent-title" className="text-3xl font-semibold text-white">
                Need help urgently?
              </h2>
              <p className="mt-2 text-pine-100">
                {site.name} can&rsquo;t respond in an emergency. These free services can help you right now.
              </p>
            </div>
            <Link to="/resources" className="inline-flex items-center gap-2 font-bold text-sun-300 hover:text-white">
              See the full UK support directory <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
          <UrgentHelp tone="dark" />
        </Container>
      </section>

      {/* How it works */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="Simple, personal and at your pace"
            intro="No forms to qualify, no waiting lists, no judgement. Just a conversation with someone who wants to help."
            align="center"
          />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-3">
            <div aria-hidden className="absolute left-[16%] right-[16%] top-8 hidden h-0.5 border-t-2 border-dashed border-pine-200 md:block" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pine-800 font-display text-2xl font-semibold text-white ring-8 ring-cream">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* What I can help with */}
      <section className="bg-sand-100 py-24">
        <Container size="wide">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What I can help with"
              title="Help with the everyday things that weigh you down"
              intro="Every situation is different. These are some of the things people get in touch about."
            />
            <ButtonLink to="/get-help" variant="primary">
              See how I can help
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-[1.45fr_1fr]">
            <PhotoCard photo={photos.students} chip="Student life" icon={GraduationCap} className="aspect-[16/10] md:aspect-auto md:h-80" />
            <PhotoCard photo={photos.teaChat} chip="A listening ear" icon={MessageCircleHeart} className="aspect-[16/10] md:aspect-auto md:h-80" />
          </div>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helpAreas.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-4xl bg-white p-7 shadow-soft ring-1 ring-sand-200">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clay-50 text-clay-700">
                  <Icon aria-hidden className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-sans text-xl font-extrabold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Who it's for */}
      <section className="py-24">
        <Container size="wide" className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who this is for"
              title="For anyone in the UK going through a hard time"
              intro={
                <p>
                  You don&rsquo;t need to be in crisis, and you don&rsquo;t need to prove anything. If life feels
                  hard right now, you&rsquo;re welcome here.
                </p>
              }
            />
            <ul className="mt-8 grid gap-3">
              {audiences.map((a) => (
                <li key={a} className="flex items-start gap-3 text-lg">
                  <CircleCheck aria-hidden className="mt-1 h-5 w-5 shrink-0 text-clay-600" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <figure className="relative rounded-[2.5rem] bg-pine-800 p-10 text-white shadow-lift sm:p-12">
            <Quote aria-hidden className="h-10 w-10 text-clay-300" />
            <blockquote className="mt-6 font-display text-2xl leading-snug sm:text-3xl" style={{ fontVariationSettings: '"SOFT" 100' }}>
              I started {site.name} because asking for help should never feel embarrassing, complicated or
              costly. Sometimes all it takes is one person who listens and knows where to look.
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-clay-500 font-display text-xl font-semibold">
                {site.founder.firstName.replace(/[[\]]/g, '').charAt(0)}
              </span>
              <span>
                <strong className="block">{site.founder.name}</strong>
                <span className="text-pine-200">Founder, {site.name}</span>
              </span>
            </figcaption>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 font-bold text-sun-300 hover:text-white"
            >
              Read why I started this <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </figure>
        </Container>
      </section>

      {/* Promise */}
      <section className="relative overflow-hidden bg-pine-900 py-24 text-white">
        <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-pine-800/70" />
        <Container size="wide" className="relative">
          <div className="max-w-2xl">
            <Eyebrow tone="light">My promise to you</Eyebrow>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Built on trust, nothing else</h2>
            <p className="mt-4 text-lg text-pine-100">
              This isn&rsquo;t a business. There&rsquo;s nothing to sell and nothing to gain, except knowing that
              someone got the help they needed.
            </p>
          </div>
          <Promises className="mt-12" />
          <p className="mt-10">
            <Link to="/staying-safe" className="inline-flex items-center gap-2 font-bold text-sun-300 hover:text-white">
              How I keep you safe <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </p>
        </Container>
      </section>

      {/* Ways to connect */}
      <section className="py-24">
        <Container size="wide">
          <SectionHeading
            eyebrow="Get involved"
            title="Three ways to connect"
            intro="Whether you need help, know someone who does, or want to lend a hand, there's a place for you here."
            align="center"
          />
          <div className="mt-12">
            <WaysToConnect />
          </div>
        </Container>
      </section>

      {/* Latest posts */}
      {latest.length > 0 && (
        <section className="bg-sand-100 py-24">
          <Container size="wide">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Guides & blog"
                title="Useful information, in plain English"
                intro="Practical guides to the free help available across the UK."
              />
              <ButtonLink to="/blog" variant="secondary">
                View all posts
              </ButtonLink>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {latest.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-clay-600 px-8 py-14 text-center text-white sm:px-16">
            <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-clay-500" />
            <div aria-hidden className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-clay-700/60" />
            <div className="relative">
              <h2 className="text-3xl font-semibold text-white sm:text-5xl">Reaching out is the hardest part</h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-clay-50">
                Send a message whenever you&rsquo;re ready. I aim to reply within {site.responseTime}.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink to="/contact" variant="light" size="lg">
                  Send a message
                </ButtonLink>
                <ButtonLink to="/resources" variant="outlineLight" size="lg">
                  Browse UK support
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
