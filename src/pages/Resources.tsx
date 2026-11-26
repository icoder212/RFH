import { useMemo, useState } from 'react'
import { Clock, ExternalLink, MapPin, MessageSquareText, Phone, Search, X } from 'lucide-react'
import { Callout } from '../components/Callout'
import { PageHeader } from '../components/PageHeader'
import { Container } from '../components/ui/Container'
import { site } from '../config/site'
import { RESOURCES_LAST_CHECKED, resourceCategories, telHref, type Resource } from '../data/resources'
import { cn } from '../lib/cn'
import { useDocumentMeta } from '../lib/useDocumentMeta'

function matches(r: Resource, q: string) {
  const hay = [r.name, r.description, r.coverage, r.text ?? '', ...(r.phones ?? []).map((p) => p.number)]
    .join(' ')
    .toLowerCase()
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word))
}

function ResourceCard({ r }: { r: Resource }) {
  return (
    <li className="flex flex-col rounded-3xl bg-white p-6 shadow-soft ring-1 ring-sand-200">
      <h3 className="font-sans text-lg font-extrabold leading-snug text-pine-900">{r.name}</h3>
      <p className="mt-2 flex-1 text-[0.97rem] text-muted">{r.description}</p>

      {(r.phones || r.text) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {r.phones?.map((p) => (
            <a
              key={p.number}
              href={telHref(p.number)}
              className="inline-flex items-center gap-2 rounded-full bg-pine-700 px-3.5 py-2 text-sm font-extrabold text-white no-underline hover:bg-pine-800"
            >
              <Phone aria-hidden className="h-4 w-4" />
              {p.number}
              {p.label && <span className="font-semibold text-pine-100">({p.label})</span>}
            </a>
          ))}
          {r.text && (
            <span className="inline-flex items-center gap-2 rounded-full bg-clay-50 px-3.5 py-2 text-sm font-extrabold text-clay-800 ring-1 ring-clay-200">
              <MessageSquareText aria-hidden className="h-4 w-4" />
              {r.text}
            </span>
          )}
        </div>
      )}

      <dl className="mt-4 grid gap-1.5 border-t border-sand-200 pt-4 text-sm text-muted">
        {r.hours && (
          <div className="flex items-start gap-2">
            <dt>
              <Clock aria-hidden className="mt-0.5 h-4 w-4 text-pine-500" />
              <span className="sr-only">Opening hours</span>
            </dt>
            <dd>{r.hours}</dd>
          </div>
        )}
        <div className="flex items-start gap-2">
          <dt>
            <MapPin aria-hidden className="mt-0.5 h-4 w-4 text-pine-500" />
            <span className="sr-only">Covers</span>
          </dt>
          <dd>{r.coverage}</dd>
        </div>
      </dl>

      {r.url && (
        <a
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 self-start font-bold text-pine-700 hover:text-clay-700"
        >
          Visit website <ExternalLink aria-hidden className="h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </li>
  )
}

export default function Resources() {
  useDocumentMeta({
    title: 'UK support directory',
    path: '/resources',
    description:
      'Free UK helplines and services for money, food, housing, mental health, abuse, students and older people, all in one place.',
  })
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<string>('all')

  const filtered = useMemo(
    () =>
      resourceCategories
        .filter((c) => active === 'all' || c.id === active)
        .map((c) => ({ ...c, resources: query ? c.resources.filter((r) => matches(r, query)) : c.resources }))
        .filter((c) => c.resources.length > 0),
    [query, active],
  )
  const count = filtered.reduce((n, c) => n + c.resources.length, 0)

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="UK support directory"
        intro="Free, trusted services across the UK, gathered in one place. If you're not sure which one is right for you, get in touch and I'll help you find it."
      />

      <section className="py-14">
        <Container size="wide">
          <Callout className="mb-10">
            <p>
              These are independent organisations. Listing them doesn&rsquo;t mean they are connected to, or endorse,{' '}
              {site.name}. Details were checked on <strong>{RESOURCES_LAST_CHECKED}</strong>, but services can
              change, so please check the organisation&rsquo;s own website. Calls to 0800 and 0808 numbers are free
              from UK phones.
            </p>
          </Callout>

          <div className="sticky top-[4.5rem] z-30 -mx-5 border-b border-sand-200 bg-cream/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="relative shrink-0 lg:w-80">
                <label htmlFor="resource-search" className="sr-only">
                  Search services
                </label>
                <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
                <input
                  id="resource-search"
                  type="search"
                  placeholder="Search, e.g. debt, food, students"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-full border-0 bg-white py-3 pl-12 pr-10 ring-1 ring-sand-300 placeholder:text-muted/70 focus:outline-none focus:ring-[3px] focus:ring-pine-500"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:bg-sand-100"
                  >
                    <X aria-hidden className="h-4 w-4" />
                    <span className="sr-only">Clear search</span>
                  </button>
                )}
              </div>
              <div className="-mx-1 flex min-w-0 gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by topic">
                {[{ id: 'all', title: 'All topics' }, ...resourceCategories].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active === c.id}
                    onClick={() => setActive(c.id)}
                    className={cn(
                      'shrink-0 rounded-full px-4 py-2 text-sm font-bold transition',
                      active === c.id ? 'bg-pine-800 text-white' : 'bg-white text-pine-900 ring-1 ring-sand-300 hover:ring-pine-300',
                    )}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {count} services shown
          </p>

          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-xl font-bold text-pine-900">No services match &ldquo;{query}&rdquo;</p>
              <p className="mt-2 text-muted">Try a different word, or get in touch and I&rsquo;ll help you look.</p>
            </div>
          ) : (
            filtered.map(({ id, title, intro, icon: Icon, resources }) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-48 pt-14">
                <div className="flex items-start gap-4">
                  <span
                    className={cn(
                      'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl',
                      id === 'urgent' ? 'bg-clay-600 text-white' : 'bg-pine-800 text-white',
                    )}
                  >
                    <Icon aria-hidden className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 id={`${id}-title`} className="text-3xl font-semibold">
                      {title}
                    </h2>
                    <p className="mt-1 text-muted">{intro}</p>
                  </div>
                </div>
                <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {resources.map((r) => (
                    <ResourceCard key={r.name} r={r} />
                  ))}
                </ul>
              </section>
            ))
          )}
        </Container>
      </section>
    </>
  )
}
