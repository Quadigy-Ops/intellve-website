'use client'

import Link from 'next/link'
import { startTransition, useActionState, useEffect, useRef } from 'react'

import { Field, Select, TextArea, Honeypot } from '@/components/site/form-fields'
import { Button } from '@/components/ui/button'
import { industries } from '@/lib/navigation'

import { requestDemo, type DemoState } from './actions'

export const roleOptions = ['Security Head', 'CFO / COO', 'IT / Facilities', 'Other']
export const hubOptions = [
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

      <TextArea label="Message" name="message" className="sm:col-span-2" />
      <Honeypot />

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
