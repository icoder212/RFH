/**
 * Contact form: validation, spam checks and email delivery.
 *
 * Used by the Vercel function in api/contact.js, and by the local dev server (vite.config.ts).
 * Messages are emailed through your own mailbox (IONOS) using these environment variables:
 *
 *   SMTP_USER   the IONOS mailbox that sends, e.g. website@reachforhelp.org.uk (required;
 *               must be a real mailbox, not a forwarding address)
 *   SMTP_PASS   that mailbox's password                                          (required)
 *   SMTP_HOST   default smtp.ionos.co.uk
 *   SMTP_PORT   default 587 (STARTTLS). 465 also works (SSL).
 *   CONTACT_TO  where messages are delivered, default help@reachforhelp.org.uk
 *
 * Plain JavaScript on purpose: Vercel runs it directly, with no build step.
 */
import nodemailer from 'nodemailer'

const SITE_NAME = 'Reach For Help'
const DEFAULT_TO = 'help@reachforhelp.org.uk'

const REASONS = {
  help: 'I need some help',
  refer: "I'm worried about someone",
  offer: "I'd like to offer help",
  other: 'Something else',
}
const YES_NO = { yes: 'Yes', no: 'No', 'not-sure': 'Not sure' }
const TOPICS = [
  'Food & essentials',
  'Money, bills & debt',
  'Housing',
  'Student life',
  'Someone to talk to',
  'Forms & letters',
  'Something else',
]
const OFFER_TYPES = ['My time', 'My skills', 'Spare items', 'Local knowledge', 'Something else']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Messages sent faster than this after opening the form are almost certainly bots. */
const MIN_FILL_MS = 3000
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000

/** Trim, remove control characters and cap the length of a text field. */
function clean(value, max) {
  if (typeof value !== 'string') return ''
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max)
}

/** Single-line version, safe to use in email headers such as the subject. */
function oneLine(value, max) {
  return clean(value, max).replace(/[\r\n]+/g, ' ')
}

function pickList(value, allowed) {
  return Array.isArray(value) ? [...new Set(value.filter((v) => allowed.includes(v)))] : []
}

/** Check and tidy the submitted form. Returns { data } or { errors }. */
export function validate(input) {
  const body = input && typeof input === 'object' ? input : {}
  const errors = {}

  const reason = Object.hasOwn(REASONS, body.reason) ? body.reason : ''
  const contactMethod = body.contactMethod === 'email' || body.contactMethod === 'phone' ? body.contactMethod : ''
  const email = contactMethod === 'email' ? oneLine(body.email, 120) : ''
  const phone = contactMethod === 'phone' ? oneLine(body.phone, 20) : ''
  const safeToMessage = contactMethod === 'phone' && Object.hasOwn(YES_NO, body.safeToMessage) ? body.safeToMessage : ''
  const personAware = reason === 'refer' && Object.hasOwn(YES_NO, body.personAware) ? body.personAware : ''
  const message = clean(body.message, 3000)

  if (!reason) errors.reason = 'Choose what your message is about'
  if (!contactMethod) errors.contactMethod = 'Choose how you would like a reply'
  if (contactMethod === 'email' && !EMAIL_RE.test(email)) errors.email = 'Enter a valid email address'
  if (contactMethod === 'phone') {
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) errors.phone = 'Enter a valid UK phone number'
    if (!safeToMessage) errors.safeToMessage = 'Say whether it is safe to leave a message'
  }
  if (reason === 'refer' && !personAware) errors.personAware = 'Say whether the person knows you are getting in touch'
  if (message.length < 10) errors.message = 'Write a short message'
  if (body.over18 !== true) errors.over18 = 'Confirm you are 18 or over'
  if (body.consent !== true) errors.consent = 'Agree to the privacy notice'

  if (Object.keys(errors).length) return { errors }

  return {
    data: {
      reason,
      name: oneLine(body.name, 80),
      area: oneLine(body.area, 80),
      contactMethod,
      email,
      phone,
      safeToMessage,
      bestTime: oneLine(body.bestTime, 120),
      topics: reason === 'help' || reason === 'refer' ? pickList(body.topics, TOPICS) : [],
      personAware,
      offerTypes: reason === 'offer' ? pickList(body.offerTypes, OFFER_TYPES) : [],
      anonymous: reason === 'offer' && (body.anonymous === 'yes' || body.anonymous === 'no') ? body.anonymous : '',
      message,
    },
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
}

/** Build the email you receive. Safety warnings go at the very top. */
export function formatEmail(d, { receivedAt = new Date() } = {}) {
  const reasonLabel = REASONS[d.reason]
  const subject = `[${SITE_NAME}] ${reasonLabel}${d.name ? ` from ${d.name}` : ''}`

  const warnings = []
  if (d.contactMethod === 'phone' && d.safeToMessage !== 'yes')
    warnings.push(
      d.safeToMessage === 'no'
        ? 'DO NOT leave a voicemail or send a text. They said it is not safe.'
        : 'They are not sure it is safe to leave a voicemail or text. Do not leave one.',
    )
  if (d.reason === 'refer' && d.personAware !== 'yes')
    warnings.push(
      'The person they are worried about may not know about this message. Do not contact that person directly.',
    )

  const rows = [
    ['About', reasonLabel],
    ['Name', d.name || '(not given)'],
    ['Reply by', d.contactMethod === 'email' ? `Email: ${d.email}` : `Phone: ${d.phone}`],
    ...(d.contactMethod === 'phone' ? [['Safe to leave a message?', YES_NO[d.safeToMessage]]] : []),
    ['Best time to contact', d.bestTime || '(not given)'],
    ['Area', d.area || '(not given)'],
    ...(d.topics.length ? [['Topics', d.topics.join(', ')]] : []),
    ...(d.reason === 'refer' ? [['Person knows and agrees?', YES_NO[d.personAware]]] : []),
    ...(d.reason === 'offer'
      ? [
          ['Help offered', d.offerTypes.join(', ') || '(not given)'],
          ['Stay anonymous to person helped?', d.anonymous === 'yes' ? 'Yes' : d.anonymous === 'no' ? 'No' : '(not given)'],
        ]
      : []),
  ]
  const received = receivedAt.toLocaleString('en-GB', { timeZone: 'Europe/London', dateStyle: 'full', timeStyle: 'short' })
  const footer = `Received ${received} (UK time). The sender confirmed they are 18 or over and agreed to the privacy notice.`

  const text = [
    ...warnings.map((w) => `!! ${w}`),
    ...(warnings.length ? [''] : []),
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Message:',
    d.message,
    '',
    '--',
    footer,
  ].join('\n')

  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#fbf7f0;font-family:Arial,Helvetica,sans-serif;color:#1c2b29">
<div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;padding:24px;border:1px solid #ecdfca">
<p style="margin:0 0 16px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#a73a21;font-weight:bold">${escapeHtml(SITE_NAME)}: new message</p>
${warnings
  .map(
    (w) =>
      `<p style="margin:0 0 12px;padding:12px 14px;border-radius:10px;background:#fdf4ef;border:2px solid #c94a26;color:#873122;font-weight:bold">&#9888; ${escapeHtml(w)}</p>`,
  )
  .join('\n')}
<table style="width:100%;border-collapse:collapse;font-size:15px;margin:8px 0 20px">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:8px 12px 8px 0;color:#4a5a57;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 0;font-weight:bold;vertical-align:top">${escapeHtml(v)}</td></tr>`,
  )
  .join('\n')}
</table>
<p style="margin:0 0 6px;color:#4a5a57">Message</p>
<div style="white-space:pre-wrap;font-size:15px;line-height:1.6;background:#f6efe3;border-radius:12px;padding:16px">${escapeHtml(d.message)}</div>
<p style="margin:20px 0 0;font-size:12px;color:#4a5a57">${escapeHtml(footer)}</p>
</div></body></html>`

  return { subject, text, html }
}

function smtpSettings(env) {
  const user = env.SMTP_USER
  const pass = env.SMTP_PASS
  if (!user || !pass) return null
  const port = Number(env.SMTP_PORT || 587)
  return {
    host: env.SMTP_HOST || 'smtp.ionos.co.uk',
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  }
}

const hits = new Map()
/** Basic per-IP rate limit (per server instance). */
function rateLimited(ip, limit) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > limit
}

function sameOrigin(origin, host) {
  if (!origin) return true // some privacy tools strip the Origin header; other checks still apply
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

/**
 * Handle one contact form request.
 * @param {{ method: string, origin?: string, host?: string, ip?: string, body: unknown, env: Record<string, string | undefined> }} req
 * @returns {Promise<{ status: number, body: Record<string, unknown> }>}
 */
export async function handleContact({ method, origin, host, ip = 'unknown', body, env }) {
  if (method !== 'POST') return { status: 405, body: { error: 'method_not_allowed' } }
  if (!sameOrigin(origin, host)) return { status: 403, body: { error: 'forbidden' } }
  if (rateLimited(ip, Number(env.CONTACT_RATE_LIMIT || 5)))
    return { status: 429, body: { error: 'too_many_requests' } }

  const input = body && typeof body === 'object' ? body : {}

  // Spam traps: pretend it worked so bots don't learn anything.
  if (typeof input.website === 'string' && input.website.trim() !== '') return { status: 200, body: { ok: true } }
  if (typeof input.elapsedMs === 'number' && input.elapsedMs < MIN_FILL_MS) return { status: 200, body: { ok: true } }

  const { data, errors } = validate(input)
  if (errors) return { status: 400, body: { error: 'invalid', fields: errors } }

  const smtp = smtpSettings(env)
  if (!smtp) return { status: 503, body: { error: 'not_configured' } }

  const { subject, text, html } = formatEmail(data)
  try {
    const transporter = nodemailer.createTransport(smtp)
    await transporter.sendMail({
      from: { name: `${SITE_NAME} website`, address: smtp.auth.user },
      to: env.CONTACT_TO || DEFAULT_TO,
      replyTo: data.contactMethod === 'email' ? { name: data.name || '', address: data.email } : undefined,
      subject,
      text,
      html,
    })
    return { status: 200, body: { ok: true } }
  } catch (err) {
    // Log the reason (never the message content) so problems show up in Vercel's logs.
    console.error('Contact form email failed:', err && err.code, err && err.message)
    return { status: 502, body: { error: 'send_failed' } }
  }
}
