import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { waysToConnect } from '../data/content'

export function WaysToConnect() {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {waysToConnect.map(({ icon: Icon, title, text, to, cta }, i) => (
        <li key={to}>
          <Link
            to={to}
            className="group relative flex h-full flex-col overflow-hidden rounded-4xl bg-white p-7 no-underline shadow-soft ring-1 ring-sand-200 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <span
              aria-hidden
              className={[
                'absolute -right-10 -top-10 h-32 w-32 rounded-full transition-transform duration-500 group-hover:scale-125',
                ['bg-pine-50', 'bg-clay-50', 'bg-sun-100'][i % 3],
              ].join(' ')}
            />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-pine-800 text-white">
              <Icon aria-hidden className="h-6 w-6" />
            </span>
            <h3 className="relative mt-6 text-2xl font-semibold">{title}</h3>
            <p className="relative mt-3 flex-1 text-muted">{text}</p>
            <span className="relative mt-6 inline-flex items-center gap-2 font-extrabold text-clay-700">
              {cta}
              <ArrowRight aria-hidden className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
