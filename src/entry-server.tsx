/**
 * Pre-builds pages as complete HTML at deploy time (used by scripts/prerender.mjs).
 * Search engines and AI assistants that don't run JavaScript then still see every word.
 */
import { prerender } from 'react-dom/static'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { site } from './config/site'
import { getPosts } from './lib/blog'
import { ssrMeta } from './lib/useDocumentMeta'
import { routes, staticPaths } from './routes'

export { site, getPosts, staticPaths }

const handler = createStaticHandler(routes)

export async function render(path: string) {
  const context = await handler.query(new Request(`${site.url}${path}`))
  if (context instanceof Response) throw new Error(`Unexpected redirect while rendering ${path}`)
  const router = createStaticRouter(handler.dataRoutes, context)

  ssrMeta.reset()
  // hydrate={false}: no inline <script>, which keeps the strict Content Security Policy working.
  // progressiveChunkSize: Infinity writes every section in place, with no inline "swap" scripts.
  const { prelude } = await prerender(<StaticRouterProvider router={router} context={context} hydrate={false} />, {
    progressiveChunkSize: Number.POSITIVE_INFINITY,
  })
  const html = await new Response(prelude).text()
  return { html, meta: ssrMeta.get() ?? {} }
}
