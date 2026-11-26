import { Link } from 'react-router'
import { Ban, EyeOff, Laptop, LogOut, Mail, ShieldCheck, Users } from 'lucide-react'
import { Callout } from '../components/Callout'
import { PageHeader } from '../components/PageHeader'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'
import { site } from '../config/site'
import { quickExit } from '../lib/quickExit'
import { useDocumentMeta } from '../lib/useDocumentMeta'

const never = [
  'Ask you for money, a fee, a "deposit" or a donation',
  'Ask for your bank details, card number, PIN or passwords',
  'Ask you to buy gift cards, vouchers or cryptocurrency',
  'Pressure you to decide anything quickly',
  'Ask you to meet anyone alone in a private place',
  site.mailboxReady
    ? 'Contact you from any email address other than ' + site.email
    : 'Contact you out of the blue. I only ever reply to messages you have sent me first',
]

export default function StayingSafe() {
  useDocumentMeta({
    title: 'Staying safe',
    path: '/staying-safe',
    description: `How ${site.name} keeps people safe: our promises, how helpers are checked, how to spot scams, and how to browse safely.`,
  })

  return (
    <>
      <PageHeader
        eyebrow="Trust & safety"
        title="Your safety comes first, always"
        intro="When you're going through a hard time, you deserve to feel safe. Here's exactly how I protect you, and how you can protect yourself."
      />

      <section className="py-20">
        <Container size="wide" className="grid gap-12 lg:grid-cols-2">
          <div className="rounded-[2.5rem] bg-pine-900 p-8 text-white sm:p-10">
            <Ban aria-hidden className="h-9 w-9 text-clay-300" />
            <h2 className="mt-5 text-3xl font-semibold text-white">I will never&hellip;</h2>
            <ul className="mt-6 grid gap-3 text-lg text-pine-50">
              {never.map((n) => (
                <li key={n} className="flex items-start gap-3">
                  <span aria-hidden className="mt-3 h-2 w-2 shrink-0 rounded-full bg-clay-400" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid content-start gap-6">
            <SectionHeading eyebrow="Spotting scams" title="If someone uses my name to ask for money, it's a scam" />
            <p className="text-lg text-muted">
              Sadly, scammers sometimes pretend to be people who help. If anyone claiming to be from {site.name}{' '}
              asks for money or personal financial details, stop all contact.
            </p>
            <Callout title="What to do">
              <p>
                If you&rsquo;ve lost money or shared bank details, call your bank straight away on <strong>159</strong>.
                Report it to <a href="https://www.reportfraud.police.uk" target="_blank" rel="noopener noreferrer">Report Fraud</a>{' '}
                on 0300 123 2040 (or Police Scotland on 101), and please{' '}
                <Link to="/contact?reason=other">let me know</Link> too.
              </p>
            </Callout>
          </div>
        </Container>
      </section>

      <section className="bg-sand-100 py-20">
        <Container size="wide">
          <SectionHeading
            eyebrow="Helpers"
            title="How helpers are checked"
            intro="Everyone who offers help through this site is personally known to me before they help anyone."
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            <li className="rounded-4xl bg-white p-7 shadow-soft ring-1 ring-sand-200">
              <Users aria-hidden className="h-7 w-7 text-clay-600" />
              <h3 className="mt-4 font-sans text-lg font-extrabold">Known to me</h3>
              <p className="mt-2 text-muted">
                I speak to every helper first. Helpers can stay anonymous to you, but never to me.
              </p>
            </li>
            <li className="rounded-4xl bg-white p-7 shadow-soft ring-1 ring-sand-200">
              <ShieldCheck aria-hidden className="h-7 w-7 text-clay-600" />
              <h3 className="mt-4 font-sans text-lg font-extrabold">Checks where needed</h3>
              <p className="mt-2 text-muted">
                I may ask for ID and a reference, and for some kinds of help, a basic DBS (criminal record) check.
              </p>
            </li>
            <li className="rounded-4xl bg-white p-7 shadow-soft ring-1 ring-sand-200">
              <Mail aria-hidden className="h-7 w-7 text-clay-600" />
              <h3 className="mt-4 font-sans text-lg font-extrabold">The helper promise</h3>
              <p className="mt-2 text-muted">
                Every helper agrees to a <Link to="/offer-help" className="font-bold text-pine-700">code of conduct</Link>: no
                money, respect for privacy, and clear boundaries.
              </p>
            </li>
          </ul>
          <Callout className="mt-8" title="If you meet a helper in person">
            <p>
              Meet somewhere public, let someone you trust know where you&rsquo;ll be, and never hand over money or
              bank cards. You can say no or change your mind at any time, and you never need to give a reason.
            </p>
          </Callout>
        </Container>
      </section>

      <section className="py-20">
        <Container size="wide" className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Browsing safely" title="If you're worried someone might see what you're looking at" />
            <ul className="mt-8 grid gap-5 text-lg">
              <li className="flex gap-4">
                <LogOut aria-hidden className="mt-1 h-6 w-6 shrink-0 text-pine-600" />
                <span>
                  Use the <strong>Leave this site</strong> button at the bottom of every page, or press{' '}
                  <kbd className="rounded bg-sand-200 px-1.5 font-bold">Shift</kbd> three times. It takes you to the
                  BBC Weather website straight away.
                </span>
              </li>
              <li className="flex gap-4">
                <EyeOff aria-hidden className="mt-1 h-6 w-6 shrink-0 text-pine-600" />
                <span>
                  Use a private or incognito window. Your browser then won&rsquo;t save this site in your history.
                </span>
              </li>
              <li className="flex gap-4">
                <Laptop aria-hidden className="mt-1 h-6 w-6 shrink-0 text-pine-600" />
                <span>
                  If you can, use a device that others can&rsquo;t access, like a friend&rsquo;s phone or a library
                  computer. You can also clear your browsing history afterwards.
                </span>
              </li>
            </ul>
            <button
              type="button"
              onClick={quickExit}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-clay-700 px-6 py-3 font-extrabold text-white hover:bg-clay-800"
            >
              <LogOut aria-hidden className="h-5 w-5" /> Leave this site now
            </button>
          </div>
          <div className="rounded-[2.5rem] bg-white p-8 shadow-soft ring-1 ring-sand-200 sm:p-10">
            <h2 className="text-2xl font-semibold">When I might need to share information</h2>
            <p className="mt-4">
              Your information is private. But if I believe that you, or someone else, is at serious risk of harm, I
              may need to share what I know with the emergency services or the relevant authorities, even without
              permission.
            </p>
            <p className="mt-4">
              This is very rare, and where it&rsquo;s safe to do so, I will always try to talk to you about it first.
              The <Link to="/privacy" className="font-bold text-pine-700">privacy notice</Link> explains more.
            </p>
            <p className="mt-6 rounded-2xl bg-clay-50 p-4 font-bold text-clay-800 ring-1 ring-clay-200">
              If anyone is in immediate danger, call 999.
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
