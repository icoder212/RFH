import { useEffect } from 'react'
import { site } from '../config/site'

interface Meta {
  /** Page title (the site name is added automatically) */
  title?: string
  description?: string
  /** Path of the page, e.g. "/about". Used for the canonical URL. */
  path?: string
  /** Hide this page from search engines (e.g. thank-you or 404 pages) */
  noindex?: boolean
  type?: 'website' | 'article'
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

/** Sets the page title, description and social sharing tags. */
export function useDocumentMeta({ title, description, path = '/', noindex, type = 'website' }: Meta) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.name}` : `${site.name}: free, independent help for people across the UK`
    const desc = description ?? site.description
    const url = `${site.url}${path}`

    document.title = fullTitle
    setMeta('name', 'description', desc)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', type)
    setCanonical(url)
  }, [title, description, path, noindex, type])
}
