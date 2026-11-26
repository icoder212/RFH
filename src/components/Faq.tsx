import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

export interface FaqItem {
  q: string
  a: ReactNode
  /** Plain-text answer, used for search engines and AI assistants (FAQ structured data) */
  text: string
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-sand-200 overflow-hidden rounded-4xl bg-white shadow-soft ring-1 ring-sand-200">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-lg font-extrabold text-pine-900 hover:bg-sand-50 sm:px-8 [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-clay-600 transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-6 pb-6 text-muted sm:px-8 [&_a]:font-bold [&_a]:text-pine-700 [&_p+p]:mt-3">{item.a}</div>
        </details>
      ))}
    </div>
  )
}
