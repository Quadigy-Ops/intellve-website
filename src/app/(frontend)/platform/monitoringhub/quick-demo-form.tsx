'use client'

import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { requestDemo } from '@/app/(frontend)/request-a-demo/actions'
import { industryOptions, roleOptions } from '@/app/(frontend)/request-a-demo/demo-form'
import { Field, Honeypot, Select, TextArea } from '@/components/site/form-fields'
import { HubDropdown } from '@/components/site/hub-picker'
import { PhoneField } from '@/components/site/phone-field'
import { PrimaryCta, SecondaryCta, TextLink } from '@/components/ui/intellve-ui'
import { useSend } from '@/lib/use-send'
import { cn } from '@/lib/utils'

/** A whole row until the form has room for a full email address in half of one. */
const row = '@max-[30rem]:col-span-2'

/** The Request a Demo form, short enough to fit one phone screen with its panel. "Add details" opens the rest of it. */
export function QuickDemoForm() {
  const { state, pending, action, onSubmit } = useSend(requestDemo, 'demo_request')
  const [hubs, setHubs] = useState<string[]>([])
  const [more, setMore] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const sentRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (state.status === 'sent') sentRef.current?.focus()
    if (state.errors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [state])

  // The button goes away once used, so focus moves to the first field it opened. On phones that is the phone number.
  const addDetails = () => {
    const form = formRef.current
    const first = form?.querySelector<HTMLElement>('#phoneCode')?.offsetParent ? '#role' : '#phoneCode'
    flushSync(() => setMore(true))
    form?.querySelector<HTMLElement>(first)?.focus()
  }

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
      <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 @max-[18rem]:[&_input]:px-2.5 @max-[18rem]:[&_input]:placeholder:text-sm sm:gap-4">
        <Field label="Full name" name="name" autoComplete="name" required error={state.errors?.name} />
        <Field label="Company" name="company" placeholder="Your company" autoComplete="organization" required error={state.errors?.company} />
        <Field label="Work email" name="email" type="email" autoComplete="email" required error={state.errors?.email} className={row} />
        <div className={cn(row, !more && 'max-sm:hidden')}>
          <PhoneField error={state.errors?.phone} />
        </div>
        <HubDropdown value={hubs} onChange={setHubs} compact={!more} className={cn(more && 'col-span-2')} />
        {more ? (
          <>
            <Select label="Your role" name="role" options={roleOptions} className={row} />
            <Select label="Industry" name="industry" options={industryOptions} className={row} />
            <Field label="Number of sites" name="sites" type="number" min={1} inputMode="numeric" className={row} />
            <Field label="Camera and alarm brands" name="brands" className={row} />
            <TextArea label="Message" name="message" placeholder="Anything you’d like the demo to cover" className="col-span-2" />
          </>
        ) : (
          <SecondaryCta onClick={addDetails} className="w-full self-end sm:min-h-12">
            <span className="@max-[20rem]:hidden">Add details</span>
            <span className="@[20rem]:hidden">Details</span>
          </SecondaryCta>
        )}
        <Honeypot />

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
