import { Link } from 'react-router'
import { Ban, Lock, ShieldCheck } from 'lucide-react'
import { footerNav } from '../../config/navigation'
import { site } from '../../config/site'
import { Logo } from '../Logo'
import { Container } from '../ui/Container'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative mt-24 overflow-hidden bg-pine-900 text-pine-100">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-pine-800/60" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-clay-600/10" />

      <Container size="wide" className="relative pb-28 pt-16 sm:pb-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-pine-100/90">
              An independent, not-for-profit initiative helping people across the UK through hard times, one
              person at a time.
            </p>
            <ul className="mt-6 grid gap-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Ban aria-hidden className="h-4 w-4 text-clay-300" /> I will never ask you for money.
              </li>
              <li className="flex items-center gap-2.5">
                <Lock aria-hidden className="h-4 w-4 text-clay-300" /> Your details are never sold or shared for profit.
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck aria-hidden className="h-4 w-4 text-clay-300" /> No adverts, no tracking, no cookies.
              </li>
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="font-sans text-sm font-extrabold uppercase tracking-[0.14em] text-sun-300">
                  {group.title}
                </h2>
                <ul className="mt-3 grid gap-1">
                  {group.items.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="inline-block py-1 text-pine-50 no-underline hover:text-white hover:underline">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-3xl bg-pine-950/50 p-6 text-sm text-pine-100/90 ring-1 ring-white/5">
          <p>
            <strong className="text-white">If you are in danger or need urgent medical help, call 999.</strong> For
            urgent medical help that isn't life-threatening, call NHS 111. To talk to someone at any time, call
            Samaritans free on <a href="tel:116123" className="font-bold text-white">116 123</a>. {site.name} is not
            an emergency service and can't respond to urgent situations.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-pine-200 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl">
            © <span suppressHydrationWarning>{year}</span> {site.name}. Founded and run by {site.founder.name}. {site.name} is an independent personal
            initiative. It is not a registered charity or company, and it is not affiliated with, funded by or
            endorsed by any organisation mentioned on this website.
          </p>
          <p>
            <a href={`mailto:${site.email}`} className="font-bold text-white">
              {site.email}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  )
}
