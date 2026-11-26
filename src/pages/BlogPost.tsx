import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, Check, Clock, Link2 } from 'lucide-react'
import { Callout } from '../components/Callout'
import { Markdown } from '../components/Markdown'
import { PostCard } from '../components/PostCard'
import { ButtonLink } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { site } from '../config/site'
import { formatDate, getPost, getPosts } from '../lib/blog'
import { articleLd } from '../lib/structuredData'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug = '' } = useParams()
  const post = getPost(slug)
  const [copied, setCopied] = useState(false)

  useDocumentMeta({
    title: post?.title ?? 'Post not found',
    description: post?.excerpt,
    path: `/blog/${slug}`,
    type: 'article',
    noindex: !post,
    jsonLd: post ? articleLd(post) : undefined,
    published: post?.date,
    modified: post?.updated ?? post?.date,
  })

  if (!post) return <NotFound />

  const related = getPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      /* clipboard not available */
    }
  }

  return (
    <article>
      <header className="relative overflow-hidden border-b border-sand-200 bg-sand-100">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-pine-100/80" />
        <Container size="narrow" className="relative py-14 sm:py-20">
          <Link to="/blog" className="inline-flex items-center gap-2 font-bold text-pine-700 no-underline hover:text-clay-700">
            <ArrowLeft aria-hidden className="h-4 w-4" /> All guides
          </Link>
          <p className="mt-8">
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="rounded-full bg-white px-3 py-1 text-sm font-bold text-pine-800 no-underline ring-1 ring-sand-200"
            >
              {post.category}
            </Link>
          </p>
          <h1 className="mt-5 text-4xl font-semibold sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-xl text-muted">{post.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <span className="font-bold text-pine-900">By {post.author || site.founder.name}</span>
            <span>
              Published <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            {post.updated && (
              <span>
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden className="h-4 w-4" /> {post.readingMinutes} min read
            </span>
          </div>
        </Container>
      </header>

      <Container size="narrow" className="py-14">
        <Markdown>{post.body}</Markdown>

        <Callout className="mt-14" title="Please note">
          <p>
            This guide is general information, not professional advice. Rules, amounts and services can change, so
            check the official websites linked above. Last reviewed {formatDate(post.updated ?? post.date)}.
          </p>
        </Callout>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-y border-sand-200 py-6 sm:flex-row sm:items-center">
          <p className="font-bold text-pine-900">Know someone who might find this useful?</p>
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-bold text-pine-800 ring-1 ring-sand-300 hover:ring-pine-300"
          >
            {copied ? <Check aria-hidden className="h-4 w-4" /> : <Link2 aria-hidden className="h-4 w-4" />}
            {copied ? 'Link copied' : 'Copy link to share'}
          </button>
        </div>

        <div className="mt-12 rounded-[2.5rem] bg-pine-800 p-8 text-white sm:p-10">
          <h2 className="text-2xl font-semibold text-white">Need a hand with this?</h2>
          <p className="mt-2 text-pine-100">
            If you&rsquo;re not sure where to start, send me a message. It&rsquo;s free, private and there&rsquo;s no
            judgement.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink to="/contact?reason=help" variant="light">
              Ask for help
            </ButtonLink>
            <ButtonLink to="/resources" variant="outlineLight">
              UK support directory
            </ButtonLink>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="bg-sand-100 py-16">
          <Container size="wide">
            <h2 className="text-3xl font-semibold">More guides</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </article>
  )
}
