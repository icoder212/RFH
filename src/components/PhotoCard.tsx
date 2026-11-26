import type { LucideIcon } from 'lucide-react'
import type { Photo } from '../data/photos'
import { cn } from '../lib/cn'

/** A rounded photo with an optional "chip" label in the corner. */
export function PhotoCard({
  photo,
  chip,
  icon: Icon,
  className,
  imgClassName,
  priority = false,
}: {
  photo: Photo
  chip?: string
  icon?: LucideIcon
  className?: string
  imgClassName?: string
  priority?: boolean
}) {
  return (
    <figure className={cn('group relative overflow-hidden rounded-[2rem] bg-sand-200 shadow-soft', className)}>
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes={photo.srcSet ? '(min-width: 1024px) 40vw, 90vw' : undefined}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        className={cn(
          'h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]',
          imgClassName,
        )}
      />
      {chip && (
        <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 text-sm font-bold text-pine-900 shadow-soft ring-1 ring-white/60 backdrop-blur-md">
          {Icon && <Icon aria-hidden className="h-4 w-4 text-clay-600" />}
          {chip}
        </figcaption>
      )}
    </figure>
  )
}
