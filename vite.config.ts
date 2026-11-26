import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * The live web address, used for search engines and the sitemap.
 * Override with VITE_SITE_URL if the domain ever changes.
 */
const PRODUCTION_URL = 'https://www.reachforhelp.org.uk'

function resolveSiteUrl(mode: string): string {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return (env.VITE_SITE_URL || process.env.VITE_SITE_URL || PRODUCTION_URL).replace(/\/$/, '')
}

/**
 * Lets `npm run dev` answer POST /api/contact just like Vercel does, using the same code.
 * Put SMTP_USER / SMTP_PASS in a local .env.local file (never commit it) to send real emails.
 */
function devContactApi(mode: string): Plugin {
  return {
    name: 'dev-contact-api',
    apply: 'serve',
    configureServer(server) {
      const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
      server.middlewares.use('/api/contact', async (req, res) => {
        const chunks: Buffer[] = []
        for await (const chunk of req) chunks.push(chunk as Buffer)
        let body: unknown = {}
        try {
          body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
        } catch {
          body = null
        }
        const { handleContact } = await server.ssrLoadModule('/server/contact.js')
        const result = await handleContact({
          method: req.method,
          origin: req.headers.origin,
          host: req.headers.host,
          ip: req.socket.remoteAddress,
          body,
          env,
        })
        res.statusCode = result.status
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(result.body))
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const siteUrl = resolveSiteUrl(mode)
  return {
    plugins: [react(), tailwindcss(), devContactApi(mode)],
    define: siteUrl ? { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) } : {},
  }
})
