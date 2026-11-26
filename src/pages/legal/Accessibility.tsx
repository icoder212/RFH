import { LegalPage } from '../../components/LegalPage'
import { site } from '../../config/site'
import { useDocumentMeta } from '../../lib/useDocumentMeta'

export default function Accessibility() {
  useDocumentMeta({
    title: 'Accessibility',
    path: '/accessibility',
    description: `How ${site.name} works to make its website usable by as many people as possible.`,
  })

  return (
    <LegalPage
      title="Accessibility statement"
      intro="Everyone should be able to find help. I want this website to be easy to use, whatever your needs."
    >
      <h2>What I&rsquo;ve done</h2>
      <p>
        This website aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. For example, you
        should be able to:
      </p>
      <ul>
        <li>zoom in up to 400% without text spilling off the screen</li>
        <li>move around the whole website using just a keyboard</li>
        <li>use the website with a screen reader or voice control</li>
        <li>read text with strong colour contrast, in a clear, larger-than-usual font</li>
        <li>read content written in plain English</li>
        <li>use it with animations reduced, if you&rsquo;ve set that on your device</li>
      </ul>
      <p>
        There&rsquo;s also a &ldquo;Leave this site&rdquo; button on every page. You can press it, or press the Shift key
        three times, to leave quickly.
      </p>

      <h2>Known limitations</h2>
      <p>
        Some of the websites I link to are run by other organisations and may not be fully accessible. I&rsquo;m always
        working to improve this site, and I review it regularly.
      </p>

      <h2>Tell me if something doesn&rsquo;t work for you</h2>
      <p>
        If you find any part of this website hard to use, or you need information in a different format, please email{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>. I&rsquo;ll do my best to help, and to fix the problem.
      </p>
      <p>
        If you&rsquo;re deaf, hard of hearing or speech-impaired, you can contact many of the phone services listed on
        this website using Relay UK, by dialling 18001 before the number.
      </p>
    </LegalPage>
  )
}
