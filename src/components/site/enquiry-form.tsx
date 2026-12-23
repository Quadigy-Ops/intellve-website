'use client'

import { AnimatePresence, motion } from 'motion/react'
import { startTransition, useActionState, useEffect, useRef, useState } from 'react'

import { hubOptions, roleOptions } from '@/app/(frontend)/request-a-demo/demo-form'
import { Choice, Field, Honeypot, Select, TextArea } from '@/components/site/form-fields'
import { PrimaryCta, TextLink } from '@/components/ui/intellve-ui'
import { enquiryTypes, partnerTypes, systemTypes, type EnquiryKind, type EnquiryState } from '@/lib/enquiries'
import { swap } from '@/lib/motion-presets'
import { industries } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { submitEnquiry } from '@/lib/submit-enquiry'
import { useHash } from '@/lib/use-hash'

// "Partner as an OEM", the Contact page's departments and their siblings link here, so the form opens with that type chosen.
const anchors: Partial<Record<EnquiryKind, Record<string, string>>> = {
  partner: {
    'apply-oem': partnerTypes[0],
    'apply-reseller': partnerTypes[1],
    'apply-integrator': partnerTypes[2],
  },
  contact: Object.fromEntries(siteConfig.departments.map(({ id, enquiryType }) => [id, enquiryType])),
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
  const linked = anchors[kind]?.[hash]
  const [picked, setPicked] = useState('')
  const type = linked ?? picked
  const pick = (value: string) => {
    setPicked(value)
    // Drops the fragment, so this choice wins and following the same link again still works.
    if (linked) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    }
  }
  const errors = state.errors ?? {}

  useEffect(() => {
    if (state.status === 'sent') sentRef.current?.focus()
    if (state.errors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid]')?.focus()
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
        <Choice type="radio" label="Enquiry type" name="type" options={enquiryTypes} required error={errors.type} value={type} onChange={pick} className="sm:col-span-2" />
      )}
      {kind === 'partner' && (
        <Choice type="radio" label="Partner type" name="partnerType" options={partnerTypes} required error={errors.partnerType} value={type} onChange={pick} className="sm:col-span-2" />
      )}

      <Field label={kind === 'integration' ? 'Name' : 'Full name'} name="name" autoComplete="name" required error={errors.name} />
      <Field label="Company" name="company" autoComplete="organization" required={type !== 'Careers'} error={errors.company} />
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
            {type === 'Partnership' && (
              <motion.p
                key="partner"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={swap}
                className="-mx-1 overflow-hidden px-1 text-muted-foreground sm:col-span-2"
              >
                OEMs, resellers and integrators can apply through the{' '}
                <TextLink href="/partners">Partner Program</TextLink>.
              </motion.p>
            )}
            {type === 'Request a demo' && (
              <motion.div
                key="demo"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={swap}
                className="-mx-1 overflow-hidden px-1 sm:col-span-2"
              >
                <Choice type="checkbox" label="Which Hubs interest you?" name="hubs" options={hubOptions} />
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
        <PrimaryCta type="submit" disabled={pending}>
          {pending ? 'Sending…' : submitLabel[kind]}
        </PrimaryCta>
        <p className="mt-4 text-sm text-subtle-foreground">
          We use these details to reply to you. See our{' '}
          <TextLink href="/privacy-policy">
            Privacy Policy
          </TextLink>
          .
        </p>
      </div>
    </form>
  )
}
