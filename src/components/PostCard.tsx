import { Link } from 'react-router'
import { ArrowRight, Clock } from 'lucide-react'
import { formatDate, type PostMeta } from '../lib/blog'

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group relative flex h-full flex-col rounded-4xl bg-white p-7 shadow-soft ring-1 ring-sand-200 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded-full bg-pine-50 px-3 py-1 font-bold text-pine-800">{post.category}</span>
        <span className="inline-flex items-center gap-1.5 text-muted">
          <Clock aria-hidden className="h-4 w-4" />
          {post.readingMinutes} min read
        </span>
      </div>
      <h3 className="mt-5 text-xl font-semibold sm:text-2xl">
        <Link to={`/blog/${post.slug}`} className="no-underline after:absolute after:inset-0 after:rounded-4xl">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-muted">{post.excerpt}</p>
      <div className="mt-6 flex items-center justify-between text-sm">
        <time dateTime={post.date} className="text-muted">
          {formatDate(post.date)}
        </time>
        <span aria-hidden className="inline-flex items-center gap-1 font-extrabold text-clay-700">
          Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}
