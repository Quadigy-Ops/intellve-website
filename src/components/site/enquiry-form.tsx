'use client'

import { AnimatePresence, motion } from 'motion/react'
import Link from 'next/link'
import { startTransition, useActionState, useEffect, useRef, useState } from 'react'

import { hubOptions, roleOptions } from '@/app/(frontend)/request-a-demo/demo-form'
import { Field, Honeypot, Select, TextArea } from '@/components/site/form-fields'
import { Button } from '@/components/ui/button'
import { enquiryTypes, partnerTypes, systemTypes, type EnquiryKind, type EnquiryState } from '@/lib/enquiries'
import { industries } from '@/lib/navigation'
import { submitEnquiry } from '@/lib/submit-enquiry'
import { useHash } from '@/lib/use-hash'

// "Partner as an OEM" and its siblings link here, so the form opens with that type chosen.
const partnerAnchors: Record<string, string> = {
  'apply-oem': partnerTypes[0],
  'apply-reseller': partnerTypes[1],
  'apply-integrator': partnerTypes[2],
}

const submitLabel: Record<EnquiryKind, string> = {
  contact: 'Send My Request',
  partner: 'Apply Now',
  integration: 'Request an Integration',
}

export function EnquiryForm({ kind }: { kind: EnquiryKind }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry.bind(null, kind), { status: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)
  const sentRef = useRef<HTMLParagraphElement>(null)
  const hash = useHash()
  const [type, setType] = useState('')
  // A choice made by hand holds until another "Partner as…" link is followed.
  const [picked, setPicked] = useState({ hash: '', value: '' })
  const partnerType = picked.value && picked.hash === hash ? picked.value : (partnerAnchors[hash] ?? '')
  const errors = state.errors ?? {}

  useEffect(() => {
    if (state.status === 'sent') sentRef.current?.focus()
    if (state.errors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [state])

  if (state.status === 'sent') {
    return (
      <p ref={sentRef} tabIndex={-1} role="status" className="font-heading text-h3">
        {state.message}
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
      {kind === 'contact' && (
        <Select
          label="Enquiry type"
          name="type"
          options={enquiryTypes}
          required
          error={errors.type}
          value={type}
          onChange={(event) => setType(event.target.value)}
          className="sm:col-span-2"
        />
      )}
      {kind === 'partner' && (
        <Select
          label="Partner type"
          name="partnerType"
          options={partnerTypes}
          required
          error={errors.partnerType}
          value={partnerType}
          onChange={(event) => setPicked({ hash, value: event.target.value })}
          className="sm:col-span-2"
        />
      )}

      <Field label={kind === 'integration' ? 'Name' : 'Full name'} name="name" autoComplete="name" required error={errors.name} />
      <Field label="Company" name="company" autoComplete="organization" required error={errors.company} />
      <Field label={kind === 'integration' ? 'Email' : 'Work email'} name="email" type="email" autoComplete="email" required error={errors.email} />

      {kind === 'integration' ? (
        <>
          <Select label="System type" name="systemType" options={systemTypes} />
          <Field label="Brand" name="brand" />
          <Field label="Model and firmware" name="model" />
          <Field label="Number of devices" name="devices" type="number" min={1} inputMode="numeric" className="sm:col-span-2" />
          <TextArea label="Requirement" name="message" className="sm:col-span-2" />
        </>
      ) : (
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      )}

      {kind === 'partner' && (
        <>
          <Field label="Country" name="country" autoComplete="country-name" className="sm:col-span-2" />
          <TextArea label="Tell us about your business" name="message" className="sm:col-span-2" />
        </>
      )}

      {kind === 'contact' && (
        <>
          <Select label="Your role" name="role" options={roleOptions} />
          <Select label="Industry" name="industry" options={[...industries.map((industry) => industry.label), 'Other']} />
          <Field label="Number of sites" name="sites" type="number" min={1} inputMode="numeric" className="sm:col-span-2" />
          <AnimatePresence initial={false}>
            {type === 'Request a demo' && (
              <motion.div
                key="demo"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="-mx-1 overflow-hidden px-1 sm:col-span-2"
              >
                <fieldset>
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
                <Field label="Which camera and alarm brands do you run?" name="brands" className="mt-5 pb-1" />
              </motion.div>
            )}
          </AnimatePresence>
          <TextArea label="Message" name="message" className="sm:col-span-2" />
        </>
      )}

      <Honeypot />

      <div className="sm:col-span-2">
        {state.status === 'error' && (
          <p role="alert" className="mb-4 text-critical">
            {state.message}
          </p>
        )}
        <Button type="submit" variant="cta" size="pill" disabled={pending}>
          {pending ? 'Sending…' : submitLabel[kind]}
        </Button>
        <p className="mt-4 text-sm text-subtle-foreground">
          We use these details to reply to you. See our{' '}
          <Link href="/privacy-policy" className="text-primary underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  )
}
