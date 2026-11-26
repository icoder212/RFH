import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'
import { CircleAlert } from 'lucide-react'
import { cn } from '../../lib/cn'

const inputBase =
  'mt-2 block w-full rounded-2xl border-0 bg-white px-4 py-3 text-base text-ink shadow-sm ring-1 ring-inset placeholder:text-muted/60 ' +
  'focus:outline-none focus:ring-[3px] focus:ring-pine-500 transition'

export function ErrorText({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm font-bold text-clay-700">
      <CircleAlert aria-hidden className="h-4 w-4 shrink-0" />
      {children}
    </p>
  )
}

interface BaseFieldProps {
  id: string
  label: ReactNode
  hint?: ReactNode
  error?: string
  optional?: boolean
}

function Label({ id, label, optional }: { id: string; label: ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={id} className="block font-extrabold text-pine-900">
      {label} {optional && <span className="font-semibold text-muted">(optional)</span>}
    </label>
  )
}

function describedBy(id: string, hint?: ReactNode, error?: string) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined
}

export function TextField({
  id,
  label,
  hint,
  error,
  optional,
  className,
  ...props
}: BaseFieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <input
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(inputBase, error ? 'ring-2 ring-clay-600' : 'ring-sand-300')}
        {...props}
      />
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  )
}

export function TextAreaField({
  id,
  label,
  hint,
  error,
  optional,
  className,
  maxLength,
  value,
  ...props
}: BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { value: string }) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <textarea
        id={id}
        name={id}
        value={value}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(inputBase, 'min-h-40 resize-y', error ? 'ring-2 ring-clay-600' : 'ring-sand-300')}
        {...props}
      />
      <div className="flex items-start justify-between gap-4">
        <ErrorText id={`${id}-error`}>{error}</ErrorText>
        {maxLength && (
          <p className="ml-auto mt-2 text-sm text-muted" aria-live="polite">
            {value.length} / {maxLength}
          </p>
        )}
      </div>
    </div>
  )
}

interface Option<T extends string> {
  value: T
  label: string
  description?: string
}

export function RadioGroup<T extends string>({
  name,
  legend,
  hint,
  options,
  value,
  onChange,
  error,
  variant = 'pills',
  columns = 2,
}: {
  name: string
  legend: ReactNode
  hint?: ReactNode
  options: Option<T>[]
  value: T | ''
  onChange: (v: T) => void
  error?: string
  variant?: 'cards' | 'pills'
  columns?: 2 | 3 | 4
}) {
  return (
    <fieldset id={name} aria-describedby={describedBy(name, hint, error)} tabIndex={-1} className="outline-none">
      <legend className="font-extrabold text-pine-900">{legend}</legend>
      {hint && (
        <p id={`${name}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <div
        className={cn(
          'mt-3 grid gap-3',
          variant === 'cards' && columns >= 2 && 'sm:grid-cols-2',
          variant === 'pills' && 'flex flex-wrap',
        )}
      >
        {options.map((o) => {
          const checked = value === o.value
          return (
            <label
              key={o.value}
              className={cn(
                'relative flex cursor-pointer gap-3 transition has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-pine-500',
                variant === 'cards'
                  ? 'items-start rounded-3xl bg-white p-5 ring-1'
                  : 'items-center rounded-full bg-white px-4 py-2.5 ring-1',
                checked ? 'bg-pine-50 ring-2 ring-pine-600' : error ? 'ring-clay-600' : 'ring-sand-300 hover:ring-pine-300',
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                className="mt-1 h-5 w-5 shrink-0 accent-pine-700 focus:outline-none"
              />
              <span>
                <span className="block font-bold text-pine-900">{o.label}</span>
                {o.description && <span className="mt-0.5 block text-sm text-muted">{o.description}</span>}
              </span>
            </label>
          )
        })}
      </div>
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </fieldset>
  )
}

export function CheckboxGroup({
  name,
  legend,
  hint,
  options,
  values,
  onChange,
}: {
  name: string
  legend: ReactNode
  hint?: ReactNode
  options: string[]
  values: string[]
  onChange: (v: string[]) => void
}) {
  return (
    <fieldset aria-describedby={hint ? `${name}-hint` : undefined}>
      <legend className="font-extrabold text-pine-900">
        {legend} <span className="font-semibold text-muted">(optional)</span>
      </legend>
      {hint && (
        <p id={`${name}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((o) => {
          const checked = values.includes(o)
          return (
            <label
              key={o}
              className={cn(
                'flex cursor-pointer items-center gap-2.5 rounded-full px-4 py-2.5 ring-1 transition has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-pine-500',
                checked ? 'bg-pine-50 ring-2 ring-pine-600' : 'bg-white ring-sand-300 hover:ring-pine-300',
              )}
            >
              <input
                type="checkbox"
                name={name}
                value={o}
                checked={checked}
                onChange={() => onChange(checked ? values.filter((v) => v !== o) : [...values, o])}
                className="h-4 w-4 accent-pine-700 focus:outline-none"
              />
              <span className="font-semibold text-pine-900">{o}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export function Checkbox({
  id,
  checked,
  onChange,
  children,
  error,
}: {
  id: string
  checked: boolean
  onChange: (v: boolean) => void
  children: ReactNode
  error?: string
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          'flex cursor-pointer items-start gap-3 rounded-2xl bg-white p-4 ring-1 has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-pine-500',
          error ? 'ring-2 ring-clay-600' : 'ring-sand-300',
        )}
      >
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-5 w-5 shrink-0 accent-pine-700 focus:outline-none"
        />
        <span className="text-ink [&_a]:font-bold [&_a]:text-pine-700">{children}</span>
      </label>
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  )
}
