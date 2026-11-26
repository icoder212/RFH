import { Link } from 'react-router'
import { CircleX, GraduationCap, HeartHandshake, House } from 'lucide-react'
import { Callout } from '../components/Callout'
import { PageHeader } from '../components/PageHeader'
import { Promises } from '../components/Promises'
import { WaysToConnect } from '../components/WaysToConnect'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { site } from '../config/site'
import { useDocumentMeta } from '../lib/useDocumentMeta'

const aims = [
  {
    icon: House,
    title: 'Help with day-to-day living',
    text: 'A friendly first stop for anyone finding everyday life hard: food, bills, letters, loneliness, or just not knowing where to start.',
  },
  {
    icon: GraduationCap,
    title: 'Support for students',
    text: `Student life can be lonely and money can run out fast. I want students to know they're not on their own.`,
  },
  {
    icon: HeartHandshake,
    title: 'Connecting kind people',
    text: 'Lots of people want to help but don’t know how, and some would rather stay anonymous. I bring them together, carefully and safely.',
  },
]

const isNot = [
  'An emergency service. In an emergency, always call 999.',
  'A registered charity, company or part of any other organisation.',
  'A source of professional legal, medical, financial, debt or immigration advice. I’ll point you to free, qualified experts who can give it.',
  'A fundraising website. I don’t ask for, or accept, money.',
  'Linked to any political party or religious group.',
]

export default function About() {
  useDocumentMeta({
    title: 'About',
    path: '/about',
    description: `${site.name} is an independent, not-for-profit initiative${
      site.founder.name.startsWith('[') ? '' : ` founded by ${site.founder.name}`
    } to help people across the UK through hard times. Free, private and not linked to any other organisation.`,
  })

  return (
    <>
      <PageHeader
        eyebrow="About"
        title={<>One person, a lot of care, and a simple aim: to help</>}
        intro={`${site.name} is an independent, not-for-profit initiative. It exists for one reason: to help people in the UK who are going through a hard time.`}
      />

      {/* Founder story. TODO: replace with your own story, in your own words. Real stories build trust. */}
      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="sticky top-28 rounded-[2.5rem] bg-pine-800 p-8 text-white shadow-lift">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-clay-500 font-display text-4xl font-semibold ring-8 ring-pine-700">
                {site.founder.firstName.replace(/[[\]]/g, '').charAt(0)}
              </div>
              <p className="mt-6 font-display text-2xl font-semibold">{site.founder.name}</p>
              <p className="text-pine-200">
                {site.founder.role}, {site.name}
              </p>
              <dl className="mt-8 grid gap-4 border-t border-white/10 pt-6 text-sm">
                <div>
                  <dt className="text-pine-300">Founded</dt>
                  <dd className="font-bold">{site.foundedYear}</dd>
                </div>
                <div>
                  <dt className="text-pine-300">Status</dt>
                  <dd className="font-bold">Independent, not-for-profit personal initiative</dd>
                </div>
                <div>
                  <dt className="text-pine-300">Affiliations</dt>
                  <dd className="font-bold">None</dd>
                </div>
                <div>
                  <dt className="text-pine-300">Cost to you</dt>
                  <dd className="font-bold">Nothing, ever</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="prose-brand">
            <h2>Hello, I&rsquo;m {site.founder.firstName}</h2>
            <p>
              I&rsquo;m the founder of {site.name}. I started it for a simple reason: I want to help people who are
              going through a difficult time, in whatever practical way I can.
            </p>
            <p>
              Across the UK, lots of people are quietly struggling with the cost of living, with loneliness, with
              their studies, with letters they don&rsquo;t understand, or with simply not knowing where to turn.
              There&rsquo;s a lot of free help out there, but it can be hard to find, and even harder to ask for.
            </p>
            <p>
              {site.name} is my way of being that first friendly point of contact. Where I can help personally, I
              will. Where I can&rsquo;t, I&rsquo;ll do my best to connect you with kind people who have offered to
              help, many of whom prefer to stay anonymous, or with trusted organisations that specialise in what you
              need.
            </p>
            <blockquote>
              <p>
                Nobody should feel embarrassed to ask for help. Hard times can happen to any of us, and a little
                kindness at the right moment can change everything.
              </p>
            </blockquote>
            <h3>Independent, and proud of it</h3>
            <p>
              {site.name} is founded and run by me, {site.founder.name}, as an independent personal initiative. It
              is <strong>not</strong> a registered charity or company, and it is <strong>not</strong> part of,
              funded by or affiliated with any other organisation, charity, business, political party or religious
              group.
            </p>
            <p>
              When I point you towards another organisation, it&rsquo;s because I believe they can help you, not
              because of any partnership or payment. Those organisations don&rsquo;t endorse {site.name}.
            </p>
            <h3>Not for profit. Just for people.</h3>
            <p>
              This isn&rsquo;t a business and never will be. There are no fees, no adverts, no affiliate links, and
              no selling of data. I don&rsquo;t ask for, or accept, money from the people I help, or from anyone
              else.
            </p>
          </div>
        </Container>
      </section>

      {/* Aims */}
      <section className="bg-sand-100 py-20">
        <Container size="wide">
          <SectionHeading eyebrow="Why this exists" title="What I&rsquo;m here to do" align="center" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {aims.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-4xl bg-white p-8 shadow-soft ring-1 ring-sand-200">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pine-800 text-white">
                  <Icon aria-hidden className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20">
        <Container size="wide">
          <SectionHeading
            eyebrow="Values"
            title="The promises I make to everyone"
            intro="These aren't just words. They guide every message I reply to and every connection I make."
          />
          <Promises tone="light" className="mt-12" />
        </Container>
      </section>

      {/* What this is not */}
      <section className="pb-20">
        <Container>
          <div className="rounded-[2.5rem] bg-white p-8 shadow-soft ring-1 ring-sand-200 sm:p-12">
            <h2 className="text-3xl font-semibold">Being clear about what {site.name} is not</h2>
            <p className="mt-3 text-muted">Honesty matters, so here are the limits:</p>
            <ul className="mt-8 grid gap-4">
              {isNot.map((t) => (
                <li key={t} className="flex items-start gap-3 text-lg">
                  <CircleX aria-hidden className="mt-1 h-5 w-5 shrink-0 text-clay-600" />
                  {t}
                </li>
              ))}
            </ul>
            <Callout className="mt-8">
              Want to know more about how your information is handled? Read the{' '}
              <Link to="/privacy">privacy notice</Link> and <Link to="/staying-safe">how I keep you safe</Link>.
            </Callout>
          </div>
        </Container>
      </section>

      <section className="pb-4">
        <Container size="wide">
          <SectionHeading title="Ready to connect?" align="center" />
          <div className="mt-10">
            <WaysToConnect />
          </div>
        </Container>
      </section>
    </>
  )
}
