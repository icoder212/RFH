import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'
import { QuickExit } from './QuickExit'
import { SafetyBar } from './SafetyBar'

/** Scroll to top (or to #anchor) and move keyboard focus to the main content on page change. */
function useRouteFocus(mainRef: React.RefObject<HTMLElement | null>) {
  const { pathname, hash } = useLocation()
  const first = useRef(true)

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    if (first.current) {
      first.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash, mainRef])
}

function PageLoading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-4 border-pine-100 border-t-pine-600" />
      <span className="sr-only">Loading…</span>
    </div>
  )
}

export function Layout() {
  const mainRef = useRef<HTMLElement>(null)
  useRouteFocus(mainRef)

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-sun-400 px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <SafetyBar />
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <QuickExit />
    </>
  )
}
