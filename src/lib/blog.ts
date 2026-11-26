/**
 * Blog posts live in src/content/blog as Markdown (.md) files.
 * To publish a new post, copy src/content/blog/_template.md, rename it
 * (the file name becomes the web address) and fill in the details at the top.
 */

export interface PostMeta {
  slug: string
  title: string
  excerpt: string
  date: string // YYYY-MM-DD
  updated?: string
  category: string
  tags: string[]
  author: string
  readingMinutes: number
  draft: boolean
  /** Optional: orders posts that share the same date (lower comes first) */
  order: number
}

export interface Post extends PostMeta {
  body: string
}

const files = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** Minimal front-matter parser: supports `key: value` and `key: [a, b, c]`. */
function parseFrontMatter(raw: string): { data: Record<string, string | string[]>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!match) return { data: {}, body: raw }
  const data: Record<string, string | string[]> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    let value = line.slice(idx + 1).trim()
    if (!key) continue
    if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value
        .slice(1, -1)
        .split(',')
        .map((v) => v.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean)
    } else {
      value = value.replace(/^["']|["']$/g, '')
      data[key] = value
    }
  }
  return { data, body: match[2] }
}

function toPost(path: string, raw: string): Post {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const { data, body } = parseFrontMatter(raw)
  const words = body.split(/\s+/).filter(Boolean).length
  const str = (k: string, fallback = '') => (typeof data[k] === 'string' ? (data[k] as string) : fallback)
  return {
    slug,
    title: str('title', slug),
    excerpt: str('excerpt'),
    date: str('date', '1970-01-01'),
    updated: str('updated') || undefined,
    category: str('category', 'Guides'),
    tags: Array.isArray(data.tags) ? data.tags : [],
    author: str('author'),
    readingMinutes: Math.max(1, Math.round(words / 220)),
    draft: str('draft') === 'true',
    order: Number(str('order', '100')) || 100,
    body,
  }
}

const allPosts: Post[] = Object.entries(files)
  .filter(([path]) => !path.split('/').pop()!.startsWith('_'))
  .map(([path, raw]) => toPost(path, raw))
  .filter((p) => !p.draft || import.meta.env.DEV)
  .sort((a, b) => (a.date === b.date ? a.order - b.order : a.date < b.date ? 1 : -1))

export function getPosts(): Post[] {
  return allPosts
}

export function getPost(slug: string): Post | undefined {
  return allPosts.find((p) => p.slug === slug)
}

export function getCategories(): string[] {
  return [...new Set(allPosts.map((p) => p.category))].sort()
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
