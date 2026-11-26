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
  url: ((import.meta.env.VITE_SITE_URL as string | undefined) || window.location.origin).replace(/\/$/, ''),

  /** The inbox you'll answer from. Shown across the site and in the legal pages. */
  email: 'hello@kushchheda.com',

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
    lastUpdated: '23 November 2026',
    /** TODO: change to "Scotland" or "Northern Ireland" if you live there. */
    jurisdiction: 'England and Wales',
    /** How long contact messages are kept after the last contact. */
    retentionMonths: 12,
    /** Who provides the contact form service (named in the Privacy notice). */
    formProvider: 'Formspree',
    formProviderPrivacyUrl: 'https://formspree.io/legal/privacy-policy',
  },

  /** Contact form endpoint: set VITE_CONTACT_ENDPOINT in a .env file (see .env.example). */
  formEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? '',

  /** Where the "Leave this site" button sends people. */
  quickExitUrl: 'https://www.bbc.co.uk/weather',
} as const

export type Site = typeof site
