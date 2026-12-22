'use client'

import Link from 'next/link'
import { startTransition, useActionState, useEffect, useRef } from 'react'

import { requestDemo, type DemoState } from '@/app/(frontend)/request-a-demo/actions'
import { Field } from '@/app/(frontend)/request-a-demo/demo-form'
import { Button } from '@/components/ui/button'

export function QuickDemoForm() {
  const [state, action, pending] = useActionState<DemoState, FormData>(requestDemo, {
    status: 'idle',
  })
  const formRef = useRef<HTMLFormElement>(null)
  const sentRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (state.status === 'sent') sentRef.current?.focus()
    if (state.errors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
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
      className="grid gap-4 sm:grid-cols-2"
    >
      <Field label="First name" name="name" placeholder="Priya" autoComplete="given-name" required error={state.errors?.name} />
      <Field label="Last name" name="lastName" placeholder="Sharma" autoComplete="family-name" />
      <Field label="Work email" name="email" placeholder="name@company.com" type="email" autoComplete="email" required error={state.errors?.email} className="sm:col-span-2" />
      <Field label="Organization" name="company" placeholder="Company or site name" autoComplete="organization" required error={state.errors?.company} className="sm:col-span-2" />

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
          {pending ? 'Sending…' : 'Request a Demo'}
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
