import { Check, ChevronDown } from 'lucide-react'

import { TextLink } from '@/components/ui/intellve-ui'
import { consentPurposes, type ConsentPurpose } from '@/lib/enquiries'
import { cn } from '@/lib/utils'

export const control =
  'w-full min-h-12 rounded-full border border-input bg-background px-5 text-foreground placeholder:text-subtle-foreground placeholder:opacity-100 placeholder:text-base aria-invalid:border-destructive'

/** The example shown in an empty field, by field name, so every form gives the same one. A `placeholder` replaces it. */
const hints: Record<string, string> = {
  name: 'Priya Sharma',
  company: 'Your company’s name',
  email: 'name@company.com',
  sites: 'Such as 12',
  brands: 'Axis, Dahua, Texecom',
  brand: 'Such as Axis',
  model: 'As on its label',
  devices: 'Such as 40',
  territory: 'e.g. Mumbai and Pune, Gujarat, or Pan-India',
}

/** Picking from a short list as chips: one with `radio`, any number with `checkbox`. */
export function Choice({
  type,
  label,
  name,
  options,
  error,
  required,
  value,
  onChange,
  even,
  className,
}: {
  type: 'radio' | 'checkbox'
  label: string
  name: string
  options: readonly string[]
  error?: string
  required?: boolean
  value?: string
  onChange?: (value: string) => void
  /** For four chips: two and two where the `@container` form can't hold them in one row. */
  even?: boolean
  className?: string
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined} className={cn('min-w-0', className)}>
      <legend className="mb-3 text-sm font-semibold">
        {label}
        {!required && <span className="font-normal text-subtle-foreground"> (optional)</span>}
      </legend>
      <div className={cn('flex flex-wrap gap-2', even && '@[20rem]:@max-[34rem]:grid @[20rem]:@max-[34rem]:grid-cols-2')}>
        {options.map((option, index) => (
          <label
            key={option}
            className={cn(
              'flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-input px-4 text-sm transition-colors duration-200 hover:border-primary/60 has-checked:border-primary has-checked:bg-primary/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring',
              error && 'border-destructive',
            )}
          >
            <span className="relative grid shrink-0 place-items-center">
              <input
                type={type}
                name={name}
                value={option}
                required={type === 'radio' && required}
                // The form moves focus here when nothing was chosen.
                data-invalid={(error && index === 0) || undefined}
                className={cn(
                  'peer size-4 cursor-pointer appearance-none border border-input bg-background outline-none checked:border-primary',
                  type === 'radio' ? 'rounded-full checked:border-[5px]' : 'rounded-[5px] checked:bg-primary',
                )}
                {...(onChange && { checked: value === option, onChange: () => onChange(option) })}
              />
              {type === 'checkbox' && <Check aria-hidden className="pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100" />}
            </span>
            {option}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-critical">
          {error}
        </p>
      )}
    </fieldset>
  )
}

export function Field({
  label,
  name,
  error,
  required,
  className,
  ...props
}: React.ComponentProps<'input'> & { label: string; name: string; error?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">
        {label}
        {!required && <span className="font-normal text-subtle-foreground"> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        placeholder={hints[name]}
        className={control}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-critical">
          {error}
        </p>
      )}
    </div>
  )
}

export function Select({
  label,
  name,
  options,
  error,
  required,
  className,
  ...props
}: React.ComponentProps<'select'> & { label: string; name: string; options: readonly string[]; error?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">
        {label}
        {!required && <span className="font-normal text-subtle-foreground"> (optional)</span>}
      </label>
      <div className="relative">
        <select
          id={name}
          name={name}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          defaultValue={props.value === undefined ? '' : undefined}
          className={cn(control, "cursor-pointer appearance-none pr-12 has-[option[value='']:checked]:text-subtle-foreground [&>option]:text-foreground")}
          {...props}
        >
          <option value="">Choose one</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4.5 size-4 -translate-y-1/2 text-muted-foreground" />
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-critical">
          {error}
        </p>
      )}
    </div>
  )
}

export function TextArea({ label, name, placeholder, className }: { label: string; name: string; placeholder: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">
        {label}
        <span className="font-normal text-subtle-foreground"> (optional)</span>
      </label>
      <textarea id={name} name={name} rows={4} maxLength={3000} placeholder={placeholder} className={cn(control, 'rounded-md py-3')} />
    </div>
  )
}

/** People never see this field; many bots fill it. */
export function Honeypot() {
  return (
    <div hidden aria-hidden>
      <label htmlFor="website">Leave this empty</label>
      <input id="website" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  )
}

/** Consent to use what the form collects, for one purpose. Never ticked in advance. A form whose purpose changes gives it a new `key`, so the tick doesn't carry over. */
export function ConsentBox({ purpose, error, className }: { purpose: ConsentPurpose; error?: string; className?: string }) {
  return (
    <div className={cn('text-sm', className)}>
      <div className="flex items-start gap-3">
        <span className="relative mt-0.5 grid shrink-0 place-items-center">
          <input
            id="consent"
            type="checkbox"
            name="consent"
            value="yes"
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'consent-error' : undefined}
            className="peer size-5 cursor-pointer appearance-none rounded-[6px] border border-input bg-background checked:border-primary checked:bg-primary aria-invalid:border-destructive"
          />
          <Check aria-hidden className="pointer-events-none absolute size-4 text-primary-foreground opacity-0 peer-checked:opacity-100" />
        </span>
        <label htmlFor="consent" className="cursor-pointer text-muted-foreground">
          I agree that Intellve may use these details to {consentPurposes[purpose]}, as its{' '}
          <TextLink href="/privacy-policy" target="_blank">
            Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
          </TextLink>{' '}
          explains.
        </label>
      </div>
      {error && (
        <p id="consent-error" className="mt-2 text-critical">
          {error}
        </p>
      )}
    </div>
  )
}
