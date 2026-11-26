import { Link, useSearchParams } from 'react-router'
import { ArrowRight, Clock } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { PostCard } from '../components/PostCard'
import { Container } from '../components/ui/Container'
import { site } from '../config/site'
import { formatDate, getCategories, getPosts } from '../lib/blog'
import { cn } from '../lib/cn'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { useHydrated } from '../lib/useHydrated'

export default function Blog() {
  useDocumentMeta({
    title: 'Guides & blog',
    path: '/blog',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `Guides & blog | ${site.name}`,
        url: `${site.url}/blog`,
        inLanguage: 'en-GB',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: getPosts().map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${site.url}/blog/${p.slug}`,
            name: p.title,
          })),
        },
      },
    ],
    description: `Plain-English guides from ${site.name} on finding free help in the UK: food, money, housing, student life and more.`,
  })
  const [params, setParams] = useSearchParams()
  const hydrated = useHydrated()
  const category = hydrated ? params.get('category') : null
  const categories = getCategories()
  const all = getPosts()
  const posts = category ? all.filter((p) => p.category === category) : all
  const [featured, ...rest] = posts

  return (
    <>
      <PageHeader
        eyebrow="Guides & blog"
        title="Helpful information, in plain English"
        intro="Practical guides to the free support available across the UK, written to be clear and easy to act on."
      />

      <section className="py-14">
        <Container size="wide">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter posts by topic">
            {[null, ...categories].map((c) => (
              <button
                key={c ?? 'all'}
                type="button"
                aria-pressed={category === c}
                onClick={() => setParams(c ? { category: c } : {})}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-bold transition',
                  category === c ? 'bg-pine-800 text-white' : 'bg-white text-pine-900 ring-1 ring-sand-300 hover:ring-pine-300',
                )}
              >
                {c ?? 'All posts'}
              </button>
            ))}
          </div>

          {!featured ? (
            <p className="py-20 text-center text-lg text-muted">No posts yet. Check back soon.</p>
          ) : (
            <>
              <article className="group relative mt-10 grid overflow-hidden rounded-[2.5rem] bg-pine-800 text-white shadow-lift lg:grid-cols-[1.2fr_1fr]">
                <div className="p-8 sm:p-12">
                  <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-sun-300">Latest · {featured.category}</p>
                  <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                    <Link to={`/blog/${featured.slug}`} className="no-underline after:absolute after:inset-0">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-lg text-pine-100">{featured.excerpt}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-pine-200">
                    <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock aria-hidden className="h-4 w-4" /> {featured.readingMinutes} min read
                    </span>
                    <span aria-hidden className="inline-flex items-center gap-1 font-extrabold text-sun-300">
                      Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
                <div aria-hidden className="relative hidden min-h-64 lg:block">
                  <div className="absolute -right-10 top-10 h-72 w-72 rounded-full bg-pine-700" />
                  <div className="absolute bottom-10 right-40 h-40 w-40 rounded-full bg-clay-500/80" />
                  <div className="absolute right-24 top-20 h-16 w-16 rounded-full bg-sun-300" />
                </div>
              </article>

              {rest.length > 0 && (
                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p) => (
                    <PostCard key={p.slug} post={p} />
                  ))}
                </div>
              )}
            </>
          )}
        </Container>
      </section>
    </>
  )
}
