import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { Photo } from '../data/photos'
import { cn } from '../lib/cn'
import { PhotoCard } from './PhotoCard'
import { Container } from './ui/Container'
import { Eyebrow } from './ui/SectionHeading'

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
  photo,
  photoChip,
  photoIcon,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  children?: ReactNode
  /** Optional photo shown beside the heading on larger screens */
  photo?: Photo
  photoChip?: string
  photoIcon?: LucideIcon
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-sand-200 bg-sand-100">
      <div aria-hidden className="bg-hero-glow pointer-events-none absolute inset-0 -z-10 opacity-70" />
      {!photo && (
        <>
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full bg-pine-100/80" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 right-40 -z-10 h-56 w-56 rounded-full bg-clay-100/80" />
          <div aria-hidden className="pointer-events-none absolute right-24 top-16 -z-10 h-8 w-8 rounded-full bg-sun-300/70" />
        </>
      )}
      <Container
        size={photo ? 'wide' : 'default'}
        className={cn('relative py-16 sm:py-20', photo && 'grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16')}
      >
        <div className="min-w-0 max-w-3xl">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
          {intro && <div className="mt-5 text-lg text-muted sm:text-xl">{intro}</div>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {photo && (
          <div className="relative hidden md:block md:max-w-2xl lg:max-w-none">
            <div aria-hidden className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem] bg-clay-100" />
            <PhotoCard
              photo={photo}
              chip={photoChip}
              icon={photoIcon}
              priority
              className="aspect-[16/9] rounded-[2.25rem] shadow-lift ring-8 ring-white lg:aspect-[6/5]"
            />
          </div>
        )}
      </Container>
    </section>
  )
}
