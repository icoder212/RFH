import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { CircleAlert, Lock, Send } from 'lucide-react'
import { site } from '../../config/site'
import { Button } from '../ui/Button'
import { Checkbox, CheckboxGroup, RadioGroup, TextAreaField, TextField } from './Fields'

export type Reason = 'help' | 'refer' | 'offer' | 'other'
type YesNo = 'yes' | 'no' | 'not-sure'

interface FormValues {
  reason: Reason | ''
  name: string
  contactMethod: 'email' | 'phone' | ''
  email: string
  phone: string
  safeToMessage: YesNo | ''
  bestTime: string
  area: string
  topics: string[]
  personAware: YesNo | ''
  offerTypes: string[]
  anonymous: 'yes' | 'no' | ''
  message: string
  over18: boolean
  consent: boolean
  /** Honeypot: real people never see or fill this in */
  website: string
}

type Errors = Partial<Record<keyof FormValues, string>>

const reasons: { value: Reason; label: string; description: string }[] = [
  { value: 'help', label: 'I need some help', description: 'For myself, or my household' },
  { value: 'refer', label: `I'm worried about someone`, description: 'A friend, relative, neighbour or student' },
  { value: 'offer', label: `I'd like to offer help`, description: 'Time, skills or spare items' },
  { value: 'other', label: 'Something else', description: 'A question, idea or suggestion' },
]

const topics = [
  'Food & essentials',
  'Money, bills & debt',
  'Housing',
  'Student life',
  'Someone to talk to',
  'Forms & letters',
  'Something else',
]

const offerTypes = ['My time', 'My skills', 'Spare items', 'Local knowledge', 'Something else']

const MESSAGE_MAX = 3000

const initial = (reason: Reason | ''): FormValues => ({
  reason,
  name: '',
  contactMethod: '',
  email: '',
  phone: '',
  safeToMessage: '',
  bestTime: '',
  area: '',
  topics: [],
  personAware: '',
  offerTypes: [],
  anonymous: '',
  message: '',
  over18: false,
  consent: false,
  website: '',
})

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: FormValues): Errors {
  const e: Errors = {}
  if (!v.reason) e.reason = 'Choose what your message is about'
  if (!v.contactMethod) e.contactMethod = 'Choose how you would like me to reply'
  if (v.contactMethod === 'email' && !EMAIL_RE.test(v.email.trim()))
    e.email = 'Enter an email address, like name@example.com'
  if (v.contactMethod === 'phone') {
    const digits = v.phone.replace(/[^\d]/g, '')
    if (digits.length < 10 || digits.length > 13) e.phone = 'Enter a UK phone number, like 07700 900 123'
    if (!v.safeToMessage) e.safeToMessage = 'Tell me if it is safe to leave a message'
  }
  if (v.reason === 'refer' && !v.personAware) e.personAware = 'Tell me if the person knows you are getting in touch'
  if (v.message.trim().length < 10) e.message = 'Tell me a little about why you are getting in touch'
  if (!v.over18) e.over18 = 'Confirm that you are 18 or over'
  if (!v.consent) e.consent = 'Agree to the privacy notice so I can reply to you'
  return e
}

const fieldOrder: (keyof FormValues)[] = [
  'reason',
  'contactMethod',
  'email',
  'phone',
  'safeToMessage',
  'personAware',
  'message',
  'over18',
  'consent',
]

function labelFor<T extends string>(list: { value: T; label: string }[], value: string) {
  return list.find((o) => o.value === value)?.label ?? value
}

const yesNo: { value: YesNo; label: string }[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'not-sure', label: 'Not sure' },
]

/** Human-readable summary, used when the visitor's own email app is the fallback. */
function buildEmailSummary(v: FormValues) {
  const reason = labelFor(reasons, v.reason)
  return {
    _subject: `[${site.name}] ${reason}`,
    'About': reason,
    'Name': v.name || '(not given)',
    'Reply by': v.contactMethod,
    email: v.contactMethod === 'email' ? v.email.trim() : '',
    'Phone': v.contactMethod === 'phone' ? v.phone.trim() : '',
    'Safe to leave a message?': v.contactMethod === 'phone' ? labelFor(yesNo, v.safeToMessage) : 'n/a',
    'Best time to contact': v.bestTime || '(not given)',
    'Area': v.area || '(not given)',
    'Topics': v.topics.join(', ') || '(none)',
    'Person aware of referral?': v.reason === 'refer' ? labelFor(yesNo, v.personAware) : 'n/a',
    'Help offered': v.reason === 'offer' ? v.offerTypes.join(', ') || '(not given)' : 'n/a',
    'Stay anonymous to person helped?': v.reason === 'offer' ? v.anonymous || '(not given)' : 'n/a',
    'Message': v.message.trim(),
    'Confirmed 18+': v.over18 ? 'Yes' : 'No',
    'Privacy consent': v.consent ? `Yes (privacy notice dated ${site.legal.lastUpdated})` : 'No',
    _gotcha: v.website,
  }
}

function mailtoFallback(v: FormValues) {
  const p = buildEmailSummary(v)
  const body = Object.entries(p)
    .filter(([k]) => !k.startsWith('_'))
    .map(([k, val]) => `${k}: ${val}`)
    .join('\n')
  return `mailto:${site.email}?subject=${encodeURIComponent(p._subject)}&body=${encodeURIComponent(body)}`
}

/** What the website's own server (api/contact.js) receives. */
function buildApiPayload(v: FormValues, elapsedMs: number) {
  return {
    reason: v.reason,
    name: v.name.trim(),
    area: v.area.trim(),
    contactMethod: v.contactMethod,
    email: v.contactMethod === 'email' ? v.email.trim() : '',
    phone: v.contactMethod === 'phone' ? v.phone.trim() : '',
    safeToMessage: v.contactMethod === 'phone' ? v.safeToMessage : '',
    bestTime: v.bestTime.trim(),
    topics: v.topics,
    personAware: v.reason === 'refer' ? v.personAware : '',
    offerTypes: v.reason === 'offer' ? v.offerTypes : [],
    anonymous: v.reason === 'offer' ? v.anonymous : '',
    message: v.message.trim(),
    over18: v.over18,
    consent: v.consent,
    website: v.website,
    elapsedMs,
  }
}

export function ContactForm({
  defaultReason,
  onSuccess,
}: {
  defaultReason: Reason | ''
  onSuccess: (reason: Reason) => void
}) {
  const [values, setValues] = useState<FormValues>(() => initial(defaultReason))
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'error' | 'busy'>('idle')
  const summaryRef = useRef<HTMLDivElement>(null)
  const submitted = useRef(false)
  const openedAt = useRef(Date.now())

  useEffect(() => {
    if (defaultReason) setValues((v) => ({ ...v, reason: defaultReason }))
  }, [defaultReason])

  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value }
      if (submitted.current) setErrors(validate(next))
      return next
    })
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    submitted.current = true
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }

    // Bots fill hidden fields: pretend it worked, send nothing.
    if (values.website) {
      onSuccess(values.reason as Reason)
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(buildApiPayload(values, Date.now() - openedAt.current)),
      })
      if (res.ok) {
        onSuccess(values.reason as Reason)
        return
      }
      if (res.status === 503) {
        // Email sending isn't set up yet: hand over to the visitor's email app so nothing is lost.
        window.location.href = mailtoFallback(values)
        onSuccess(values.reason as Reason)
        return
      }
      if (res.status === 429) {
        setStatus('busy')
        return
      }
      if (res.status === 400) {
        const data = (await res.json().catch(() => null)) as { fields?: Errors } | null
        const fields = data?.fields ?? {}
        const known = Object.fromEntries(Object.entries(fields).filter(([k]) => fieldOrder.includes(k as keyof FormValues)))
        if (Object.keys(known).length) {
          setStatus('idle')
          setErrors(known)
          requestAnimationFrame(() => summaryRef.current?.focus())
          return
        }
      }
      throw new Error(`Status ${res.status}`)
    } catch {
      setStatus('error')
    }
  }

  const errorList = fieldOrder.filter((k) => errors[k]).map((k) => ({ key: k, message: errors[k]! }))
  const r = values.reason

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-9">
      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="error-summary-title"
          className="rounded-3xl bg-clay-50 p-6 outline-none ring-2 ring-clay-600"
        >
          <h2 id="error-summary-title" className="flex items-center gap-2 font-sans text-lg font-extrabold text-clay-800">
            <CircleAlert aria-hidden className="h-5 w-5" /> Please check a few things
          </h2>
          <ul className="mt-3 grid gap-1.5">
            {errorList.map(({ key, message }) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  className="font-bold text-clay-800 underline"
                  onClick={(e) => {
                    e.preventDefault()
                    const el = document.getElementById(key)
                    const target = el?.tagName === 'FIELDSET' ? el.querySelector('input') : el
                    el?.scrollIntoView({ block: 'center' })
                    target?.focus({ preventScroll: true })
                  }}
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <RadioGroup
        name="reason"
        legend="What is your message about?"
        options={reasons}
        value={values.reason}
        onChange={(v) => set('reason', v)}
        error={errors.reason}
        variant="cards"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          id="name"
          label="What should I call you?"
          hint="A first name or nickname is fine."
          optional
          autoComplete="given-name"
          value={values.name}
          onChange={(e) => set('name', e.target.value)}
          maxLength={80}
        />
        <TextField
          id="area"
          label="Town, city or area"
          hint="Helps me find local support. Please don't give your full address."
          optional
          autoComplete="address-level2"
          value={values.area}
          onChange={(e) => set('area', e.target.value)}
          maxLength={80}
        />
      </div>

      <div className="grid gap-6 rounded-3xl bg-sand-50 p-6 ring-1 ring-sand-200">
        <RadioGroup
          name="contactMethod"
          legend="How would you like me to reply?"
          hint="Choose whichever is safest and easiest for you."
          options={[
            { value: 'email', label: 'Email' },
            { value: 'phone', label: 'Phone call or text' },
          ]}
          value={values.contactMethod}
          onChange={(v) => set('contactMethod', v)}
          error={errors.contactMethod}
        />
        {values.contactMethod === 'email' && (
          <TextField
            id="email"
            type="email"
            label="Email address"
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            value={values.email}
            onChange={(e) => set('email', e.target.value)}
            error={errors.email}
            maxLength={120}
          />
        )}
        {values.contactMethod === 'phone' && (
          <>
            <TextField
              id="phone"
              type="tel"
              label="Phone number"
              autoComplete="tel"
              inputMode="tel"
              value={values.phone}
              onChange={(e) => set('phone', e.target.value)}
              error={errors.phone}
              maxLength={20}
            />
            <RadioGroup
              name="safeToMessage"
              legend="Is it safe for me to leave a voicemail or text?"
              hint="If someone else might see or hear it, choose No and I won't leave a message."
              options={yesNo}
              value={values.safeToMessage}
              onChange={(v) => set('safeToMessage', v)}
              error={errors.safeToMessage}
            />
          </>
        )}
        {values.contactMethod && (
          <TextField
            id="bestTime"
            label="Best and safest times to contact you"
            hint="For example: weekday mornings, or after 6pm."
            optional
            value={values.bestTime}
            onChange={(e) => set('bestTime', e.target.value)}
            maxLength={120}
          />
        )}
      </div>

      {(r === 'help' || r === 'refer') && (
        <CheckboxGroup
          name="topics"
          legend={r === 'refer' ? 'What might they need help with?' : 'What would you like help with?'}
          hint="Choose any that apply."
          options={topics}
          values={values.topics}
          onChange={(v) => set('topics', v)}
        />
      )}

      {r === 'refer' && (
        <RadioGroup
          name="personAware"
          legend="Does the person know you're getting in touch, and are they happy for you to?"
          hint="If not, please don't include their name or contact details. Just describe the situation and I'll suggest ways you could help."
          options={yesNo}
          value={values.personAware}
          onChange={(v) => set('personAware', v)}
          error={errors.personAware}
        />
      )}

      {r === 'offer' && (
        <>
          <CheckboxGroup
            name="offerTypes"
            legend="How would you like to help?"
            options={offerTypes}
            values={values.offerTypes}
            onChange={(v) => set('offerTypes', v)}
          />
          <RadioGroup
            name="anonymous"
            legend="Would you like to stay anonymous to the person you help?"
            hint="You'll still need to share who you are with me, to keep everyone safe."
            options={[
              { value: 'yes', label: 'Yes, please' },
              { value: 'no', label: `No, I'm happy to be known` },
            ]}
            value={values.anonymous}
            onChange={(v) => set('anonymous', v)}
          />
        </>
      )}

      <TextAreaField
        id="message"
        label={
          r === 'offer'
            ? 'Tell me a little about yourself and what you could offer'
            : r === 'refer'
              ? 'Tell me about the situation'
              : 'Your message'
        }
        hint="Share as much or as little as you're comfortable with. Please don't include bank details, passwords or detailed medical information."
        value={values.message}
        onChange={(e) => set('message', e.target.value)}
        error={errors.message}
        maxLength={MESSAGE_MAX}
        rows={7}
      />

      {/* Honeypot field, hidden from people and screen readers */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set('website', e.target.value)}
        />
      </div>

      <div className="grid gap-4">
        <Checkbox id="over18" checked={values.over18} onChange={(v) => set('over18', v)} error={errors.over18}>
          I&rsquo;m 18 or over.{' '}
          <span className="text-muted">
            Under 18? Please contact <a href="https://www.childline.org.uk" target="_blank" rel="noopener noreferrer">Childline</a>{' '}
            free on 0800 1111, or talk to an adult you trust.
          </span>
        </Checkbox>
        <Checkbox id="consent" checked={values.consent} onChange={(v) => set('consent', v)} error={errors.consent}>
          I agree to {site.name} using the information I&rsquo;ve given to reply to me and help with my request, as
          explained in the{' '}
          <Link to="/privacy" target="_blank">
            privacy notice
          </Link>
          . I can ask for my details to be deleted at any time.
        </Checkbox>
      </div>

      {status === 'busy' && (
        <div role="alert" className="rounded-3xl bg-clay-50 p-5 ring-2 ring-clay-600">
          <p className="font-extrabold text-clay-800">Sorry, too many messages have been sent from here recently.</p>
          <p className="mt-1">
            Please wait a few minutes and try again, or email me directly at{' '}
            <a href={mailtoFallback(values)} className="font-bold text-pine-700">
              {site.email}
            </a>
            .
          </p>
        </div>
      )}

      {status === 'error' && (
        <div role="alert" className="rounded-3xl bg-clay-50 p-5 ring-2 ring-clay-600">
          <p className="font-extrabold text-clay-800">Sorry, your message didn&rsquo;t send.</p>
          <p className="mt-1">
            Please check your internet connection and try again, or email me directly at{' '}
            <a href={mailtoFallback(values)} className="font-bold text-pine-700">
              {site.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-sm text-muted">
          <Lock aria-hidden className="h-4 w-4 text-pine-600" />
          Your message is sent securely and read only by me.
        </p>
        <Button type="submit" variant="accent" size="lg" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
          <Send aria-hidden className="h-5 w-5" />
        </Button>
      </div>
    </form>
  )
}
