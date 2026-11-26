import { Link } from 'react-router'
import { LegalPage } from '../../components/LegalPage'
import { site } from '../../config/site'
import { useDocumentMeta } from '../../lib/useDocumentMeta'

export default function Privacy() {
  useDocumentMeta({
    title: 'Privacy notice',
    path: '/privacy',
    description: `How ${site.name} collects, uses and protects your personal information, and your rights under UK data protection law.`,
  })
  const { legal, email, founder, name } = site

  return (
    <LegalPage
      title="Privacy notice"
      intro="Your privacy matters, especially when you're going through a hard time. This notice explains, in plain English, what information I collect, why, and how I keep it safe."
    >
      <h2>The short version</h2>
      <ul>
        <li>I only collect what I need to reply to you and help you.</li>
        <li>I never sell your information or use it for marketing.</li>
        <li>I only share it with a helper or organisation if you agree, except in an emergency where someone is at serious risk.</li>
        <li>This website uses no cookies, no analytics and no tracking.</li>
        <li>You can ask to see, correct or delete your information at any time.</li>
      </ul>

      <h2>1. Who I am</h2>
      <p>
        {name} is an independent, not-for-profit personal initiative founded and run by {founder.name}. For the
        purposes of UK data protection law (the UK GDPR and the Data Protection Act 2018), I am the &ldquo;controller&rdquo;
        of your personal information. In this notice, &ldquo;I&rdquo;, &ldquo;me&rdquo; and &ldquo;my&rdquo; mean{' '}
        {founder.name}.
      </p>
      <p>
        You can contact me about anything in this notice at <a href={`mailto:${email}`}>{email}</a>.
      </p>

      <h2>2. What information I collect</h2>
      <h3>When you contact me</h3>
      <p>When you use the contact form or email me, I collect what you choose to give me. That may include:</p>
      <ul>
        <li>the name or nickname you&rsquo;d like me to use</li>
        <li>your email address or phone number, and when and how it&rsquo;s safe to contact you</li>
        <li>your town or area (not your full address)</li>
        <li>what you&rsquo;d like help with, and your message</li>
        <li>confirmation that you&rsquo;re 18 or over, and that you agreed to this notice</li>
      </ul>

      <h3>Sensitive information</h3>
      <p>
        Some information is extra sensitive under the law, such as details about your health, religion, ethnicity or
        sexuality. I don&rsquo;t ask for it. If you choose to share it because it helps explain your situation, I will
        only use it to help you, with your explicit consent. Please don&rsquo;t send detailed medical information, bank
        details or passwords.
      </p>

      <h3>Information about someone else</h3>
      <p>
        If you contact me about someone else, please only share their details if they know and agree, or if you
        believe they&rsquo;re at risk and can&rsquo;t be asked. Otherwise, please describe the situation without names
        or contact details.
      </p>

      <h3>If you offer to help</h3>
      <p>
        If you offer to become a helper, I&rsquo;ll keep your contact details, how you&rsquo;d like to help and notes from
        our conversations. To keep people safe, I may ask to see ID and a reference, and for some kinds of help, a
        basic DBS (criminal record) certificate. I&rsquo;ll only do this with your agreement. I won&rsquo;t keep a
        copy of your DBS certificate, only a note that it was checked and the date.
      </p>

      <h3>When you visit the website</h3>
      <p>
        This website does not use cookies, analytics or tracking tools, and it doesn&rsquo;t load fonts or scripts from
        advertising companies. Like all websites, the company that hosts it may automatically keep basic technical logs
        (such as IP addresses and the pages requested) for a short time, to keep the site secure and working. See the{' '}
        <Link to="/cookies">cookies page</Link>.
      </p>

      <h2>3. How I use your information, and the legal reasons</h2>
      <p>The law says I must have a valid reason (a &ldquo;lawful basis&rdquo;) to use your information:</p>
      <div>
        <table>
          <thead>
            <tr>
              <th>What I use it for</th>
              <th>Lawful basis</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Replying to you and helping with your request</td>
              <td>Your consent. For sensitive information, your explicit consent.</td>
            </tr>
            <tr>
              <td>Connecting you with a helper or organisation</td>
              <td>Your consent, which I&rsquo;ll ask for each time</td>
            </tr>
            <tr>
              <td>Checking and matching helpers, to keep people safe</td>
              <td>Legitimate interests (keeping everyone safe), and your consent for any DBS check</td>
            </tr>
            <tr>
              <td>Protecting someone at serious risk of harm</td>
              <td>Vital interests, and the safeguarding conditions in the Data Protection Act 2018</td>
            </tr>
            <tr>
              <td>Meeting a legal requirement, such as a court order</td>
              <td>Legal obligation</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        You can withdraw your consent at any time by emailing me. This won&rsquo;t affect anything I did with your
        information before you withdrew it.
      </p>

      <h2>4. Who I share it with</h2>
      <ul>
        <li>
          <strong>Helpers and organisations:</strong> only if you agree, and only what they need to know.
        </li>
        <li>
          <strong>Service providers</strong> who help run this website and handle messages for me. They may only use
          your information to provide their service to me:
          <ul>
            {legal.processors.map((p) => (
              <li key={p.name}>
                <a href={p.privacyUrl}>{p.name}</a>, which {p.role}
              </li>
            ))}
          </ul>
          When you use the contact form, your message goes straight to my inbox. It isn&rsquo;t stored on the
          website, and you won&rsquo;t receive an automatic email from me, in case someone else can see your inbox.
        </li>
        <li>
          <strong>Emergency services or authorities:</strong> only if I believe you or someone else is at serious risk of
          harm, or if the law requires it. Where it&rsquo;s safe, I&rsquo;ll talk to you first.
        </li>
      </ul>
      <p>I will never sell your information, or share it for marketing.</p>

      <h2>5. Information stored outside the UK</h2>
      <p>
        The contact form is processed on Vercel&rsquo;s servers in London. Vercel is a US company, so some
        information, such as technical logs, may be handled outside the UK. When this happens, the safeguards required
        by UK law are in place, such as the UK&ndash;US &ldquo;data bridge&rdquo; or the ICO&rsquo;s International Data
        Transfer Agreement.
      </p>

      <h2>6. How long I keep it</h2>
      <p>
        I keep messages and notes for up to {legal.retentionMonths} months after we were last in touch, then delete them
        securely. I&rsquo;ll delete them sooner if you ask. I&rsquo;ll only keep information longer if there&rsquo;s a
        safeguarding concern or a legal reason to do so.
      </p>

      <h2>7. Keeping it safe</h2>
      <p>
        I use strong, unique passwords and two-step sign-in on my accounts, keep my devices encrypted and up to date,
        and I am the only person who reads messages sent through this website. Helpers only ever receive the minimum
        information they need, and only with your agreement.
      </p>

      <h2>8. Your rights</h2>
      <p>Under UK data protection law, you have the right to:</p>
      <ul>
        <li>ask for a copy of the information I hold about you</li>
        <li>ask me to correct anything that&rsquo;s wrong</li>
        <li>ask me to delete your information</li>
        <li>ask me to limit how I use it, or object to how I use it</li>
        <li>ask for your information in a format you can take elsewhere</li>
        <li>withdraw your consent at any time</li>
      </ul>
      <p>
        To use any of these rights, email <a href={`mailto:${email}`}>{email}</a>. It&rsquo;s free, and I&rsquo;ll
        reply within one month. I may need to check it&rsquo;s really you before sharing anything.
      </p>

      <h2>9. Under 18s</h2>
      <p>
        {name} is for adults aged 18 and over. If you&rsquo;re under 18, please contact{' '}
        <a href="https://www.childline.org.uk">Childline</a> free on 0800 1111. If I learn I&rsquo;ve received
        information from someone under 18, I&rsquo;ll point them to Childline and delete it, unless I need to keep it
        to protect them.
      </p>

      <h2>10. Concerns and complaints</h2>
      <p>
        If you&rsquo;re unhappy with how I&rsquo;ve handled your information, please tell me first at{' '}
        <a href={`mailto:${email}`}>{email}</a>. I&rsquo;ll acknowledge your complaint within 30 days and try to put
        things right.
      </p>
      <p>
        You also have the right to complain to the Information Commissioner&rsquo;s Office (ICO), the UK&rsquo;s data
        protection regulator: <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a> or 0303 123
        1113.
      </p>

      <h2>11. Changes to this notice</h2>
      <p>
        If I change this notice, I&rsquo;ll update the date at the top of the page. If the changes are important,
        I&rsquo;ll let anyone I&rsquo;m currently helping know.
      </p>
    </LegalPage>
  )
}
