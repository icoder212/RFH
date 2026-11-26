import { ButtonLink } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function NotFound() {
  useDocumentMeta({ title: 'Page not found', noindex: true })
  return (
    <section className="py-24">
      <Container size="narrow" className="text-center">
        <p className="font-display text-7xl font-semibold text-clay-400">404</p>
        <h1 className="mt-4 text-4xl font-semibold">Sorry, this page can&rsquo;t be found</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">
          It may have moved, or the link might be wrong. Let&rsquo;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink to="/" variant="primary">
            Go to the home page
          </ButtonLink>
          <ButtonLink to="/get-help" variant="secondary">
            Ask for help
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
