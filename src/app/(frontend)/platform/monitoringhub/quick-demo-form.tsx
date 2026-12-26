'use client'

import { useEffect, useRef } from 'react'

import { requestDemo } from '@/app/(frontend)/request-a-demo/actions'
import { Field } from '@/components/site/form-fields'
import { PrimaryCta, TextLink } from '@/components/ui/intellve-ui'
import { useSend } from '@/lib/use-send'

export function QuickDemoForm() {
  const { state, pending, action, onSubmit } = useSend(requestDemo, 'demo_request')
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
      // The QR code on the printed MonitoringHub brochure opens #demo-form: don't rename it.
      id="demo-form"
      ref={formRef}
      action={action}
      onSubmit={onSubmit}
      noValidate
      className="@container sm:scroll-mt-8"
    >
      <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 max-sm:[&_input]:min-h-11 max-sm:[&_input]:px-4 max-sm:[&_label]:mb-1.5 sm:gap-4">
        <Field label="First name" name="name" placeholder="Priya" autoComplete="given-name" required error={state.errors?.name} />
        <Field label="Last name" name="lastName" placeholder="Sharma" autoComplete="family-name" className="@max-[18rem]:[&_label>span]:sr-only" />
        <Field label="Work email" name="email" type="email" autoComplete="email" required error={state.errors?.email} className="@max-[26rem]:col-span-2" />
        <Field label="Organization" name="company" placeholder="Company or site" autoComplete="organization" required error={state.errors?.company} className="@max-[26rem]:col-span-2" />

        <div hidden aria-hidden>
          <label htmlFor="website">Leave this empty</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="col-span-2 max-sm:mt-1">
          {state.status === 'error' && (
            <p role="alert" className="mb-4 text-critical">
              {state.message}
            </p>
          )}
          <PrimaryCta type="submit" disabled={pending}>
            {pending ? 'Sending…' : 'Request a Demo'}
          </PrimaryCta>
          <p className="mt-4 text-sm text-subtle-foreground max-sm:mt-2.5 max-[22rem]:text-xs">
            We use these details to arrange your demo. See our{' '}
            <TextLink href="/privacy-policy">
              Privacy Policy
            </TextLink>
            .
          </p>
        </div>
      </div>
    </form>
  )
}
