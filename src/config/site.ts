/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS: edit this file first.
 *  Everything marked TODO should be replaced before going live.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /** Brand name, used across the whole site */
  name: 'Reach For Help',
  tagline: 'Real help from a real person. Free, private and independent.',
  description:
    'Free, friendly and independent help for people across the UK going through a hard time, from everyday living costs to student life. Talk to a real person, in confidence.',

  /**
   * Your live web address (no trailing slash). Used for search engines and the sitemap.
   * On Vercel this is filled in automatically from your production domain.
   * To override it, set VITE_SITE_URL (see .env.example).
   */
  url: (
    (import.meta.env.VITE_SITE_URL as string | undefined) ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://www.reachforhelp.org.uk')
  ).replace(/\/$/, ''),

  /** The address people contact you on. Shown across the site and in the legal pages. */
  email: 'help@reachforhelp.org.uk',

  /**
   * EMAIL SWITCH
   * false = help@ is only a forwarding address (no email hosting yet):
   *         the Contact page asks people to email you instead of showing the form, and the site
   *         doesn't promise replies come from help@ (a forwarding address can't send email).
   * true  = you have a real mailbox and have added SMTP_USER / SMTP_PASS in Vercel (see README):
   *         the contact form is switched back on.
   */
  mailboxReady: false,

  founder: {
    /** TODO: your name as you want it shown publicly (a first name is fine). */
    name: '[Founder name]',
    firstName: '[Founder name]',
    role: 'Founder',
  },

  /** Be honest and realistic. It's better to promise less and deliver more. */
  responseTime: '3 working days',

  /** Year the initiative started (shown in the footer and About page). */
  foundedYear: 2026,

  legal: {
    /** Update whenever you change the Privacy notice or Terms. */
    lastUpdated: '26 November 2026',
    /** TODO: change to "Scotland" or "Northern Ireland" if you live there. */
    jurisdiction: 'England and Wales',
    /** How long contact messages are kept after the last contact. */
    retentionMonths: 12,
    /** Companies that handle contact form messages for you (named in the Privacy notice). */
    processors: [
      {
        name: 'Vercel',
        role: 'hosts this website and securely passes contact form messages to my inbox',
        privacyUrl: 'https://vercel.com/legal/privacy-policy',
      },
      {
        name: 'IONOS',
        role: 'manages email for reachforhelp.org.uk and delivers messages to my private inbox',
        privacyUrl: 'https://www.ionos.co.uk',
      },
    ],
  },

  /** Where the contact form sends messages (this site's own server function, see api/contact.js). */
  formEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '/api/contact',

  /** Where the "Leave this site" button sends people. */
  quickExitUrl: 'https://www.bbc.co.uk/weather',
} as const

export type Site = typeof site
