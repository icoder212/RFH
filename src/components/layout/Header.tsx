import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { mainNav } from '../../config/navigation'
import { cn } from '../../lib/cn'
import { Logo } from '../Logo'
import { ButtonLink } from '../ui/Button'
import { Container } from '../ui/Container'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-300',
        scrolled || open ? 'border-sand-200 bg-cream/90 backdrop-blur-md' : 'border-transparent bg-cream',
      )}
    >
      <Container size="wide" className="flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'whitespace-nowrap rounded-full px-3.5 py-2 text-[0.95rem] font-bold no-underline transition-colors',
                      isActive ? 'bg-pine-100 text-pine-900' : 'text-ink/80 hover:bg-sand-100 hover:text-pine-900',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <ButtonLink to="/contact" variant="accent" size="sm" className="whitespace-nowrap">
              Get in touch
            </ButtonLink>
          </span>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-pine-900 hover:bg-sand-100 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </Container>

      <div id="mobile-menu" hidden={!open} className="border-t border-sand-200 bg-cream xl:hidden">
        <Container size="wide" className="py-4">
          <nav aria-label="Mobile">
            <ul className="grid gap-1 md:grid-cols-2">
              {[...mainNav, { label: 'Contact', to: '/contact' }].map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-2xl px-4 py-3 text-lg font-bold no-underline',
                        isActive ? 'bg-pine-100 text-pine-900' : 'text-ink hover:bg-sand-100',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </header>
  )
}
