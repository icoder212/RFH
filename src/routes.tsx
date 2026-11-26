import { lazy } from 'react'
import type { RouteObject } from 'react-router'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const GetHelp = lazy(() => import('./pages/GetHelp'))
const Refer = lazy(() => import('./pages/Refer'))
const OfferHelp = lazy(() => import('./pages/OfferHelp'))
const Resources = lazy(() => import('./pages/Resources'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const Contact = lazy(() => import('./pages/Contact'))
const StayingSafe = lazy(() => import('./pages/StayingSafe'))
const Privacy = lazy(() => import('./pages/legal/Privacy'))
const Terms = lazy(() => import('./pages/legal/Terms'))
const Cookies = lazy(() => import('./pages/legal/Cookies'))
const Accessibility = lazy(() => import('./pages/legal/Accessibility'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Every page on the site. Used in the browser (App.tsx) and when pre-building pages (entry-server.tsx). */
export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'get-help', element: <GetHelp /> },
      { path: 'refer', element: <Refer /> },
      { path: 'offer-help', element: <OfferHelp /> },
      { path: 'resources', element: <Resources /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/:slug', element: <BlogPost /> },
      { path: 'contact', element: <Contact /> },
      { path: 'staying-safe', element: <StayingSafe /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
      { path: 'cookies', element: <Cookies /> },
      { path: 'accessibility', element: <Accessibility /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]

/** Pages that are pre-built as HTML (blog posts are added automatically). */
export const staticPaths = [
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
