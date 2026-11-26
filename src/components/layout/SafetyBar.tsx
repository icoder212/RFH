import { Phone } from 'lucide-react'
import { Container } from '../ui/Container'

export function SafetyBar() {
  return (
    <div className="bg-pine-950 text-pine-50">
      <Container size="wide" className="flex flex-col gap-1 py-2 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-x-1.5">
          <Phone aria-hidden className="h-3.5 w-3.5 text-clay-300" />
          <span>
            In danger right now? Call{' '}
            <a href="tel:999" className="font-extrabold text-white underline decoration-clay-300 decoration-2">
              999
            </a>
            .
          </span>
          <span>
            Need to talk? Samaritans, free, 24/7:{' '}
            <a href="tel:116123" className="font-extrabold text-white underline decoration-clay-300 decoration-2">
              116&nbsp;123
            </a>
          </span>
        </p>
        <p className="hidden text-pine-200 lg:block">
          This site is not an emergency service.
        </p>
      </Container>
    </div>
  )
}
