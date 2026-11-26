import { Link } from 'react-router'
import { LegalPage } from '../../components/LegalPage'
import { site } from '../../config/site'
import { photoCredits } from '../../data/photos'
import { useDocumentMeta } from '../../lib/useDocumentMeta'

export default function Terms() {
  useDocumentMeta({
    title: 'Terms of use & disclaimer',
    path: '/terms',
    description: `The terms of use and disclaimer for the ${site.name} website and the free help it offers.`,
  })
  const { name, founder, email, legal } = site

  return (
    <LegalPage
      title="Terms of use & disclaimer"
      intro={`These terms explain how the ${name} website and the free help it offers work. By using this website you agree to them. They're written to be clear and fair.`}
    >
      <h2>1. About {name}</h2>
      <p>
        {name} is an independent, not-for-profit personal initiative founded and run by {founder.name} (&ldquo;I&rdquo;,
        &ldquo;me&rdquo;). It is <strong>not</strong> a registered charity, company or public body, and it is not
        affiliated with, funded by or endorsed by any other organisation, including any organisation mentioned or
        linked to on this website.
      </p>
      <p>
        {name} does not ask for, or accept, money from anyone. Anyone asking for money in its name is not acting for
        it. Please see <Link to="/staying-safe">Staying safe</Link>.
      </p>

      <h2>2. Not an emergency service</h2>
      <p>
        Messages are not monitored around the clock and I can&rsquo;t respond to emergencies. If you or someone else is
        in danger, call <strong>999</strong>. For urgent medical help, call <strong>NHS 111</strong>. To talk to someone
        at any time, call Samaritans free on <strong>116 123</strong>.
      </p>

      <h2>3. Information, not professional advice</h2>
      <p>
        The guides, blog posts and directory on this website are general information to help you find support. They
        are not legal, medical, financial, debt, tax, housing or immigration advice, and they don&rsquo;t replace advice
        from a qualified professional about your own situation.
      </p>
      <p>
        I work hard to keep information accurate and up to date, and each guide shows when it was last reviewed. But
        rules, amounts and services change, and I can&rsquo;t guarantee everything is complete or current. Please check
        with the official source or a qualified adviser before making important decisions.
      </p>
      <p>
        I do not give immigration advice. In the UK, only advisers regulated to do so may give it, and I&rsquo;ll point
        you to one if you need it.
      </p>

      <h2>4. The help I offer</h2>
      <ul>
        <li>Help is free, voluntary and given on a best-efforts basis. I can&rsquo;t promise to help everyone, or to fix every problem.</li>
        <li>The service is for adults aged 18 and over.</li>
        <li>You stay in control. You can stop at any time, and you don&rsquo;t have to accept any help that&rsquo;s offered.</li>
        <li>I may decline or stop helping if someone is abusive, threatening, dishonest or puts others at risk.</li>
      </ul>

      <h2>5. Helpers</h2>
      <p>
        Helpers are private individuals who volunteer in a personal capacity. They are not my employees or agents, and
        they are not volunteers of a registered charity. I take reasonable steps to check helpers and every helper
        agrees to a code of conduct, but I can&rsquo;t guarantee how any person will behave. Please follow the advice on{' '}
        <Link to="/staying-safe">Staying safe</Link>, and tell me straight away about any concern.
      </p>
      <p>
        Any items passed on through {name} are gifts from private individuals, given as they are. Please check items,
        especially electrical items, before using them.
      </p>

      <h2>6. Links to other websites</h2>
      <p>
        This website links to other organisations because I believe they may help. I don&rsquo;t control those websites
        and am not responsible for their content, services or privacy practices. A link is not an endorsement or a
        partnership.
      </p>

      <h2>7. Using this website</h2>
      <p>Please don&rsquo;t use this website or the contact form to:</p>
      <ul>
        <li>send false, misleading, abusive, threatening or unlawful content</li>
        <li>pretend to be someone else, or share someone&rsquo;s details without a good reason</li>
        <li>send spam or advertising, or try to disrupt or gain unauthorised access to the website</li>
      </ul>

      <h2>8. Sharing the content</h2>
      <p>
        The text and design of this website belong to {founder.name}. You&rsquo;re welcome to share links to it, and to
        print or share the guides for personal or non-commercial use, as long as you credit {name} and don&rsquo;t
        change their meaning.
      </p>

      <h2>9. Liability</h2>
      <p>
        Nothing in these terms limits or excludes liability for death or personal injury caused by negligence, for
        fraud, or for anything else that cannot be limited or excluded by law.
      </p>
      <p>
        Otherwise, because this is a free, voluntary service, and as far as the law allows, I am not liable for any loss
        or damage arising from using this website, relying on its information, or any help, items or contact arranged
        through it, including the acts of helpers or third-party organisations.
      </p>

      <h2>10. Your privacy</h2>
      <p>
        How I use your information is explained in the <Link to="/privacy">privacy notice</Link>.
      </p>

      <h2>11. Changes to these terms</h2>
      <p>I may update these terms from time to time. The date at the top shows when they last changed.</p>

      <h2>12. Law</h2>
      <p>
        These terms are governed by the law of {legal.jurisdiction}. If you live elsewhere in the UK, you can also bring
        any claim in the courts where you live.
      </p>

      <h2>13. Photos</h2>
      <p>
        Photos on this website are stock images, used for illustration only. The people shown are models. They are not
        connected to {name} and are not people who have been helped by it. The photos come from{' '}
        <a href="https://unsplash.com">Unsplash</a> and are used under the{' '}
        <a href="https://unsplash.com/license">Unsplash License</a>. With thanks to the photographers:{' '}
        {photoCredits.map((p, i) => (
          <span key={p.credit.url}>
            <a href={p.credit.url}>{p.credit.name}</a>
            {i < photoCredits.length - 2 ? ', ' : i === photoCredits.length - 2 ? ' and ' : '.'}
          </span>
        ))}
      </p>

      <h2>14. Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </LegalPage>
  )
}
