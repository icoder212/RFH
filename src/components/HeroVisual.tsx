import { Check, Lock, MapPin, MessageCircleHeart } from 'lucide-react'
import { photos } from '../data/photos'

const steps = [
  { title: 'Message sent securely', note: 'Just now', done: true },
  { title: 'Read personally', note: 'By a real person, not a bot', done: true },
  { title: 'A plan, together', note: 'At your pace', done: false },
]

/** Hero photo composition: warm photography plus a small "how it works" card. */
export function HeroVisual() {
  const main = photos.heroTea
  const inset = photos.talkingSquare

  return (
    <div className="relative mx-auto w-full max-w-md pb-6 lg:ml-auto lg:mr-6 lg:max-w-[29rem]">
      {/* Warm glow behind the photo */}
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(244_200_177/0.7),transparent)] blur-2xl"
      />

      {/* Main photo in the brand's arch shape */}
      <figure className="relative aspect-[4/5] overflow-hidden rounded-tl-[50%_40%] rounded-tr-[50%_40%] rounded-b-[2.5rem] bg-sand-200 shadow-lift ring-[10px] ring-white">
        <img
          src={main.src}
          srcSet={main.srcSet}
          sizes="(min-width: 1024px) 29rem, 90vw"
          width={main.width}
          height={main.height}
          alt={main.alt}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[45%_50%]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-pine-950/40 via-transparent to-transparent" />
        <figcaption className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1.5 text-sm font-bold text-pine-900 shadow-soft backdrop-blur-md">
          <MapPin aria-hidden className="h-4 w-4 text-clay-600" />
          Across the UK
        </figcaption>
      </figure>

      {/* Inset photo */}
      <div className="animate-float-delayed absolute -left-8 bottom-0 hidden w-44 -rotate-3 rounded-[1.75rem] bg-white p-2 shadow-lift ring-1 ring-sand-200 sm:block lg:hidden xl:-left-14 xl:block xl:w-48">
        <img
          src={inset.src}
          width={inset.width}
          height={inset.height}
          alt={inset.alt}
          loading="lazy"
          decoding="async"
          className="aspect-square w-full rounded-[1.35rem] object-cover"
        />
        <p className="flex items-center gap-1.5 px-2 pb-1 pt-2.5 text-sm font-extrabold text-pine-900">
          <MessageCircleHeart aria-hidden className="h-4 w-4 text-clay-600" />
          Someone to talk to
        </p>
      </div>

      {/* "How a message is handled" card */}
      <div
        className="animate-float absolute -right-4 top-[14%] hidden w-[17.5rem] lg:-right-3 lg:w-[16rem] xl:w-[17.5rem] rounded-3xl bg-white/95 p-4 shadow-lift ring-1 ring-sand-200 backdrop-blur-md sm:block xl:-right-12"
        aria-label="How your message is handled"
        role="img"
      >
        <div className="flex items-center justify-between gap-3 border-b border-sand-200 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-pine-800 text-white">
              <MessageCircleHeart aria-hidden className="h-4 w-4" />
            </span>
            <p className="text-sm font-extrabold leading-tight text-pine-900">Your message</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-pine-50 px-2.5 py-1 text-xs font-bold text-pine-800 ring-1 ring-pine-100">
            <Lock aria-hidden className="h-3 w-3" /> Private
          </span>
        </div>
        <ol className="mt-3 grid gap-3">
          {steps.map((s) => (
            <li key={s.title} className="flex items-start gap-3">
              {s.done ? (
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pine-600 text-white">
                  <Check aria-hidden className="h-3 w-3" strokeWidth={3} />
                </span>
              ) : (
                <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <span className="animate-soft-ping absolute h-2.5 w-2.5 rounded-full bg-clay-400" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-clay-500" />
                </span>
              )}
              <span className="leading-tight">
                <span className="block text-sm font-bold text-pine-900">{s.title}</span>
                <span className="text-xs text-muted">{s.note}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-3 border-t border-sand-200 pt-2.5 font-mono text-xs uppercase tracking-[0.1em] text-muted">
          How every request works
        </p>
      </div>
    </div>
  )
}
