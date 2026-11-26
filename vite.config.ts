import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const PAGES = [
  '/',
  '/get-help',
  '/refer',
  '/offer-help',
  '/resources',
  '/blog',
  '/about',
  '/contact',
  '/staying-safe',
  '/privacy',
  '/terms',
  '/cookies',
  '/accessibility',
]

/**
 * The live web address. Uses VITE_SITE_URL if set, otherwise the production domain Vercel
 * provides at build time (VERCEL_PROJECT_PRODUCTION_URL, e.g. "kushchheda.com").
 */
function resolveSiteUrl(mode: string): string {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const fromEnv = env.VITE_SITE_URL || process.env.VITE_SITE_URL
  const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return (fromEnv || (fromVercel ? `https://${fromVercel}` : '')).replace(/\/$/, '')
}

/** Writes sitemap.xml and robots.txt at build time, including every published blog post. */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      if (!siteUrl) {
        this.warn('No site URL known (set VITE_SITE_URL), so sitemap.xml was skipped.')
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nAllow: /\n' })
        return
      }
      const dir = 'src/content/blog'
      const posts = readdirSync(dir)
        .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
        .filter((f) => !/^draft:\s*true\s*$/m.test(readFileSync(`${dir}/${f}`, 'utf8')))
        .map((f) => `/blog/${f.replace(/\.md$/, '')}`)
      const urls = [...PAGES, ...posts]
        .map((p) => `  <url><loc>${siteUrl}${p === '/' ? '/' : p}</loc></url>`)
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const siteUrl = resolveSiteUrl(mode)
  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
    define: siteUrl ? { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) } : {},
  }
})
