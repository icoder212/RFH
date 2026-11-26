import { useEffect } from 'react'
import { site } from '../config/site'

export interface Meta {
  /** Page title (the site name is added automatically) */
  title?: string
  description?: string
  /** Path of the page, e.g. "/about". Used for the canonical URL. */
  path?: string
  /** Hide this page from search engines (e.g. 404 pages) */
  noindex?: boolean
  type?: 'website' | 'article'
  /** Structured data (schema.org JSON-LD) for search engines and AI assistants */
  jsonLd?: Record<string, unknown>[]
  /** Dates for articles (YYYY-MM-DD) */
  published?: string
  modified?: string
}

export const DEFAULT_TITLE = `${site.name}: free, independent help for people across the UK`

export function fullTitle(title?: string) {
  return title ? `${title} | ${site.name}` : DEFAULT_TITLE
}

/* ── Pre-building pages: the page being rendered records its meta here ── */
let collected: Meta | null = null
export const ssrMeta = {
  reset: () => {
    collected = null
  },
  get: () => collected,
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

/**
 * Sets the page title, description and social sharing tags.
 * When pages are pre-built, the same details are written into the HTML (see scripts/prerender.mjs).
 */
export function useDocumentMeta(meta: Meta) {
  if (import.meta.env.SSR) collected = meta

  const { title, description, path = '/', noindex, type = 'website' } = meta
  useEffect(() => {
    const t = fullTitle(title)
    const desc = description ?? site.description
    const url = `${site.url}${path === '/' ? '/' : path}`

    document.title = t
    setMeta('name', 'description', desc)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    setMeta('property', 'og:title', t)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', type)
    setCanonical(url)
  }, [title, description, path, noindex, type])
}
