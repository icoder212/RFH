import { site } from '../config/site'
import type { Post } from './blog'

/**
 * schema.org structured data (JSON-LD). Helps Google, Bing and AI assistants understand
 * who you are and what each page is. Deliberately honest: no "charity" or "NGO" claims.
 */

const orgId = `${site.url}/#organization`
const hasFounderName = !site.founder.name.startsWith('[')

export function organizationLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og-image.png`,
    email: site.email,
    description: site.description,
    slogan: site.tagline,
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    foundingDate: String(site.foundedYear),
    ...(hasFounderName ? { founder: { '@type': 'Person', name: site.founder.name } } : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'general enquiries',
      email: site.email,
      areaServed: 'GB',
      availableLanguage: 'English',
    },
  }
}

export function websiteLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.name,
    description: site.description,
    inLanguage: 'en-GB',
    publisher: { '@id': orgId },
  }
}

export function articleLd(post: Post): Record<string, unknown>[] {
  const url = `${site.url}/blog/${post.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.excerpt,
      url,
      mainEntityOfPage: url,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: 'en-GB',
      articleSection: post.category,
      keywords: post.tags.join(', '),
      image: `${site.url}/og-image.png`,
      author: hasFounderName
        ? { '@type': 'Person', name: post.author || site.founder.name }
        : { '@type': 'Organization', name: site.name, url: `${site.url}/` },
      publisher: { '@type': 'Organization', '@id': orgId, name: site.name, logo: `${site.url}/logo.png` },
      isAccessibleForFree: true,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides & blog', item: `${site.url}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ]
}
