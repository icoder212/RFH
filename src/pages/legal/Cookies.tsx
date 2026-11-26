import { Link } from 'react-router'
import { LegalPage } from '../../components/LegalPage'
import { site } from '../../config/site'
import { useDocumentMeta } from '../../lib/useDocumentMeta'

export default function Cookies() {
  useDocumentMeta({
    title: 'Cookies',
    path: '/cookies',
    description: `${site.name} does not use cookies, analytics or tracking.`,
  })

  return (
    <LegalPage title="Cookies" intro="Short and simple: this website doesn't use cookies.">
      <h2>No cookies, no tracking</h2>
      <p>
        Cookies are small files that websites put on your device, often to track what you do. To protect your privacy,{' '}
        {site.name} doesn&rsquo;t use any:
      </p>
      <ul>
        <li>no cookies of any kind</li>
        <li>no analytics or visitor tracking</li>
        <li>no advertising or social media trackers</li>
        <li>no embedded videos or maps from other companies</li>
        <li>fonts are hosted on this website, not loaded from Google or anyone else</li>
      </ul>
      <p>That&rsquo;s why you don&rsquo;t see a cookie banner here.</p>

      <h2>The contact form</h2>
      <p>
        When you send a message, the details you type are sent securely to the form service ({site.legal.formProvider})
        so they can be passed on to me. This doesn&rsquo;t place cookies on your device. See the{' '}
        <Link to="/privacy">privacy notice</Link> for how that information is used.
      </p>

      <h2>Websites I link to</h2>
      <p>
        Other organisations&rsquo; websites have their own cookie policies. When you follow a link away from this site,
        their policies apply.
      </p>

      <h2>If this changes</h2>
      <p>
        If I ever add anything that uses cookies, I&rsquo;ll update this page first, and I&rsquo;ll ask for your
        permission before using any cookies that aren&rsquo;t strictly necessary.
      </p>
    </LegalPage>
  )
}
