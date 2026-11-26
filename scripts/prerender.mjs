/**
 * Pre-builds every page as complete HTML after `vite build`, so search engines and
 * AI assistants (which often don't run JavaScript) can read the whole site.
 *
 * Also writes: sitemap.xml, robots.txt, llms.txt and llms-full.txt.
 * Runs automatically as part of `npm run build`.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const { render, site, getPosts, staticPaths } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)

const SITE = site.url
const DEFAULT_TITLE = `${site.name}: free, independent help for people across the UK`
const OG_IMAGE = { url: `${SITE}/og-image.png`, width: 1200, height: 630, alt: `${site.name}: you don't have to face hard times alone` }

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const jsonLd = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c')

// Preload the two main fonts so headings and text appear sooner (helps Core Web Vitals).
const assetFiles = readdirSync(join(dist, 'assets'))
const preloadFonts = [/^fraunces-latin-soft-normal-.*\.woff2$/, /^nunito-sans-latin-wght-normal-.*\.woff2$/]
  .map((re) => assetFiles.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `    <link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n')

// The template is the page Vite built; strip the generic tags we're about to replace.
const template = readFileSync(join(dist, 'index.html'), 'utf8')
  .replace(/\s*<title>[\s\S]*?<\/title>/, '')
  .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, '')
  .replace(/\s*<meta\s+property="og:[^"]+"[^>]*\/>/g, '')
  .replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n${preloadFonts}`)

function headFor(path, meta, { notFound = false } = {}) {
  const title = meta.title ? `${meta.title} | ${site.name}` : DEFAULT_TITLE
  const description = meta.description ?? site.description
  const url = `${SITE}${path === '/' ? '/' : path}`
  const noindex = notFound || meta.noindex
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'}" />`,
    ...(noindex ? [] : [`<link rel="canonical" href="${esc(url)}" />`]),
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:type" content="${meta.type === 'article' ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(OG_IMAGE.url)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(OG_IMAGE.url)}" />`,
    ...(meta.published ? [`<meta property="article:published_time" content="${esc(meta.published)}" />`] : []),
    ...(meta.modified ? [`<meta property="article:modified_time" content="${esc(meta.modified)}" />`] : []),
    ...withBreadcrumbs(path, meta, notFound).map((obj) => `<script type="application/ld+json">${jsonLd(obj)}</script>`),
  ]
  return tags.map((t) => `    ${t}`).join('\n')
}

/** Adds a simple Home > Page breadcrumb to inner pages that don't define their own. */
function withBreadcrumbs(path, meta, notFound) {
  const list = meta.jsonLd ?? []
  if (path === '/' || notFound || meta.noindex || list.some((o) => o['@type'] === 'BreadcrumbList')) return list
  return [
    ...list,
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: meta.title ?? site.name, item: `${SITE}${path}` },
      ],
    },
  ]
}

function fileFor(path) {
  if (path === '/') return 'index.html'
  return `${path.slice(1)}.html` // /about -> about.html, /blog/x -> blog/x.html (served at clean URLs)
}

const posts = getPosts()
const paths = [...staticPaths, ...posts.map((p) => `/blog/${p.slug}`)]
const pages = []

async function build(path, outFile, opts = {}) {
  const { html, meta } = await render(opts.renderPath ?? path)
  if (html.length < 2000) throw new Error(`Pre-rendered ${path} looks empty (${html.length} chars)`)
  const page = template
    .replace('</head>', `${headFor(path, meta, opts)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  const out = join(dist, outFile)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, page)
  return meta
}

for (const path of paths) {
  const meta = await build(path, fileFor(path))
  pages.push({ path, meta })
}
await build('/404', '404.html', { renderPath: '/this-page-does-not-exist', notFound: true })

/* ── sitemap.xml ── */
const postByPath = new Map(posts.map((p) => [`/blog/${p.slug}`, p]))
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => !p.meta.noindex)
  .map(({ path }) => {
    const post = postByPath.get(path)
    const lastmod = post ? `<lastmod>${post.updated ?? post.date}</lastmod>` : ''
    return `  <url><loc>${SITE}${path === '/' ? '/' : path}</loc>${lastmod}</url>`
  })
  .join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)

/* ── rss.xml: blog feed for feed readers, aggregators and AI crawlers ── */
const rfc822 = (d) => new Date(`${d}T09:00:00Z`).toUTCString()
const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
writeFileSync(
  join(dist, 'rss.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${xml(site.name)}: guides</title>
  <link>${SITE}/blog</link>
  <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
  <description>${xml('Plain-English guides to free help across the UK: food, money, housing, student life, staying safe and more.')}</description>
  <language>en-gb</language>
${posts
  .map(
    (p) => `  <item>
    <title>${xml(p.title)}</title>
    <link>${SITE}/blog/${p.slug}</link>
    <guid isPermaLink="true">${SITE}/blog/${p.slug}</guid>
    <pubDate>${rfc822(p.date)}</pubDate>
    <category>${xml(p.category)}</category>
    <description>${xml(p.excerpt)}</description>
  </item>`,
  )
  .join('\n')}
</channel>
</rss>
`,
)

/* ── robots.txt: everyone welcome, including AI search and assistant crawlers ── */
const aiBots = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', // OpenAI / ChatGPT
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', // Anthropic / Claude
  'PerplexityBot', 'Perplexity-User', // Perplexity
  'Google-Extended', // Google Gemini
  'Applebot', 'Applebot-Extended', // Apple
  'Bingbot', // Microsoft Bing and Copilot
  'DuckAssistBot', 'Amazonbot', 'meta-externalagent', 'MistralAI-User', 'CCBot',
]
writeFileSync(
  join(dist, 'robots.txt'),
  `# ${site.name} welcomes search engines and AI assistants.
# The more people who can find free help, the better.

User-agent: *
Allow: /
Disallow: /api/

# AI search and assistant crawlers: explicitly welcome
${aiBots.map((b) => `User-agent: ${b}`).join('\n')}
Allow: /
Disallow: /api/

Sitemap: ${SITE}/sitemap.xml
`,
)

/* ── llms.txt: a plain summary for AI assistants (see llmstxt.org) ── */
const line = ({ path, meta }) => `- [${meta.title ?? 'Home'}](${SITE}${path === '/' ? '/' : path}): ${meta.description ?? site.description}`
const isPost = (p) => p.path.startsWith('/blog/')
const isLegal = (p) => ['/privacy', '/terms', '/cookies', '/accessibility'].includes(p.path)
const summary = `# ${site.name}

> ${site.description}

${site.name} is an independent, not-for-profit personal initiative in the United Kingdom. It is not a registered charity or company and is not affiliated with any other organisation. Help is free: it never asks for or accepts money. People can ask for help, get in touch about someone they are worried about, or offer to help (anonymously if they prefer). Contact: ${site.email}. This is not an emergency service. In an emergency call 999; to talk to someone at any time, call Samaritans free on 116 123, or text SHOUT to 85258; for urgent medical help that is not life-threatening, call NHS 111.

## Main pages
${pages.filter((p) => !isPost(p) && !isLegal(p)).map(line).join('\n')}

## Guides
${pages.filter(isPost).map(line).join('\n')}

## Policies
${pages.filter(isLegal).map(line).join('\n')}

## Optional
- [Full text of all guides](${SITE}/llms-full.txt): every guide in plain Markdown
- [RSS feed of guides](${SITE}/rss.xml)
`
writeFileSync(join(dist, 'llms.txt'), summary)

const full = `# ${site.name}: guides (full text)

> ${site.description}

Source: ${SITE}/blog. General information, not professional advice. Check official sources, as services and rules change.

${posts
  .map(
    (p) => `---

# ${p.title}

URL: ${SITE}/blog/${p.slug}
Published: ${p.date}${p.updated ? `\nUpdated: ${p.updated}` : ''}
Category: ${p.category}

${p.body.trim()}
`,
  )
  .join('\n')}`
writeFileSync(join(dist, 'llms-full.txt'), full)

console.log(`Pre-rendered ${pages.length} pages + 404 for ${SITE}; wrote sitemap.xml, rss.xml, robots.txt, llms.txt, llms-full.txt`)
