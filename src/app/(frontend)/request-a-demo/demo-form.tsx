'use client'

import Link from 'next/link'
import { startTransition, useActionState, useEffect, useRef } from 'react'

import { Button } from '@/components/ui/button'
import { industries } from '@/lib/navigation'
import { cn } from '@/lib/utils'

import { requestDemo, type DemoState } from './actions'

const roleOptions = ['Security Head', 'CFO / COO', 'IT / Facilities', 'Other']
const hubOptions = [
  'WatchHub',
  'AlarmHub',
  'ControlHub',
  'BroadcastHub',
  'VaultHub',
  'InsightHub',
  'PulseHub',
  'AssetHub',
  'Not sure yet',
]

const control =
  'w-full min-h-12 rounded-full border border-input bg-background px-5 text-foreground aria-invalid:border-destructive'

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

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">
        {label}
        <span className="font-normal text-subtle-foreground"> (optional)</span>
      </label>
      <select id={name} name={name} defaultValue="" className={cn(control, 'pr-4')}>
        <option value="">Choose one</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  )
}

export function DemoForm() {
  const [state, action, pending] = useActionState<DemoState, FormData>(requestDemo, {
    status: 'idle',
  })
  const formRef = useRef<HTMLFormElement>(null)
  const sentRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (state.status === 'sent') sentRef.current?.focus()
    if (state.errors) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    }
  }, [state])

  if (state.status === 'sent') {
    return (
      <p ref={sentRef} tabIndex={-1} role="status" className="font-heading text-h3">
        Thank you. We’ve received your request and will be in touch to arrange your demo.
      </p>
    )
  }

  return (
    <form
      ref={formRef}
      action={action}
      // Submitting by hand stops React clearing the fields when there are errors.
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        startTransition(() => action(data))
      }}
      noValidate
      className="grid gap-5 sm:grid-cols-2"
    >
      <Field label="Full name" name="name" autoComplete="name" required error={state.errors?.name} />
      <Field label="Work email" name="email" type="email" autoComplete="email" required error={state.errors?.email} />
      <Field label="Company" name="company" autoComplete="organization" required error={state.errors?.company} />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      <Select label="Your role" name="role" options={roleOptions} />
      <Select label="Industry" name="industry" options={[...industries.map((i) => i.label), 'Other']} />
      <Field label="Number of sites" name="sites" type="number" min={1} inputMode="numeric" />
      <Field label="Camera and alarm brands you run" name="brands" />

      <fieldset className="sm:col-span-2">
        <legend className="mb-3 text-sm font-semibold">
          Which Hubs interest you?
          <span className="font-normal text-subtle-foreground"> (optional)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {hubOptions.map((hub) => (
            <label
              key={hub}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-input px-4 text-sm has-checked:border-primary has-checked:bg-primary/10"
            >
              <input type="checkbox" name="hubs" value={hub} className="accent-primary" />
              {hub}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-2 block text-sm font-semibold">
          Message<span className="font-normal text-subtle-foreground"> (optional)</span>
        </label>
        <textarea id="message" name="message" rows={4} maxLength={3000} className={cn(control, 'rounded-md py-3')} />
      </div>

      <div hidden aria-hidden>
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        {state.status === 'error' && (
          <p role="alert" className="mb-4 text-critical">
            {state.message}
          </p>
        )}
        <Button type="submit" variant="cta" size="pill" disabled={pending}>
          {pending ? 'Sending…' : 'Send My Request'}
        </Button>
        <p className="mt-4 text-sm text-subtle-foreground">
          We use these details to arrange your demo. See our{' '}
          <Link href="/privacy-policy" className="text-primary underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  )
}
