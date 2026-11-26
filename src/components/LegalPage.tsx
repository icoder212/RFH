import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { site } from '../config/site'
import { PageHeader } from './PageHeader'
import { Container } from './ui/Container'

const legalLinks = [
  { to: '/privacy', label: 'Privacy notice' },
  { to: '/terms', label: 'Terms & disclaimer' },
  { to: '/cookies', label: 'Cookies' },
  { to: '/accessibility', label: 'Accessibility' },
  { to: '/staying-safe', label: 'Staying safe' },
]

export function LegalPage({
  title,
  intro,
  children,
  updated = site.legal.lastUpdated,
}: {
  title: string
  intro: ReactNode
  children: ReactNode
  updated?: string
}) {
  return (
    <>
      <PageHeader eyebrow="Trust & safety" title={title} intro={intro}>
        <p className="text-sm font-bold text-muted">Last updated: {updated}</p>
      </PageHeader>
      <Container size="wide" className="grid gap-12 py-16 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Policies" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:grid lg:gap-1">
            {legalLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="block rounded-full px-4 py-2 text-sm font-bold text-pine-800 no-underline ring-1 ring-sand-300 hover:bg-sand-100 lg:rounded-xl lg:ring-0"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="prose-brand max-w-3xl">{children}</div>
      </Container>
    </>
  )
}
