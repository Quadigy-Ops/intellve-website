'use client'

import { Choice, ConsentBox, Field, Honeypot, TextArea } from '@/components/site/form-fields'
import { PhoneField } from '@/components/site/phone-field'
import { useEnquiry } from '@/components/site/use-enquiry'
import { PrimaryCta } from '@/components/ui/intellve-ui'
import { partnerTypes, systemTypes, type ConsentPurpose } from '@/lib/enquiries'

// "Partner as an OEM" and its siblings link here, so the form opens with that type chosen.
const partnerAnchors = { 'apply-oem': partnerTypes[0], 'apply-reseller': partnerTypes[1], 'apply-integrator': partnerTypes[2] }

/** The partner application and the integration request. The Contact page has its own: `components/contact/contact-form.tsx`. */
export function EnquiryForm({ kind }: { kind: 'partner' | 'integration' }) {
  const { state, errors, pending, type, pick, sentRef, form } = useEnquiry(kind, kind === 'partner' ? partnerAnchors : undefined)

  if (state.status === 'sent') {
    return (
      <p ref={sentRef} tabIndex={-1} role="status" className="font-heading text-h3">
        {state.message}
      </p>
    )
  }

  // Two columns only where a whole email address fits in one.
  return (
    <form {...form} className="@container">
      <div className="grid gap-5 @[31rem]:grid-cols-2">
        {kind === 'partner' && (
          <Choice type="radio" label="Partner type" name="partnerType" options={partnerTypes} required error={errors.partnerType} value={type} onChange={pick} className="@[31rem]:col-span-2" />
        )}
        {kind === 'integration' && <Choice type="radio" label="System type" name="systemType" options={systemTypes} className="@[31rem]:col-span-2" />}

        <Field label={kind === 'integration' ? 'Name' : 'Full name'} name="name" autoComplete="name" required error={errors.name} />
        <Field label="Company" name="company" autoComplete="organization" required error={errors.company} />
        <Field label={kind === 'integration' ? 'Email' : 'Work email'} name="email" type="email" autoComplete="email" required error={errors.email} />

        {kind === 'integration' ? (
          <>
            <Field label="Brand" name="brand" />
            <Field label="Model and firmware" name="model" />
            <Field label="Number of devices" name="devices" type="number" min={1} inputMode="numeric" />
            <TextArea label="Requirement" name="message" placeholder="What you’d like this system to do in MonitoringHub" className="@[31rem]:col-span-2" />
          </>
        ) : (
          <>
            <PhoneField error={errors.phone} />
            <Field label="Territory you want to represent" name="territory" maxLength={120} required error={errors.territory} className="@[31rem]:col-span-2 [&_input]:text-ellipsis" />
            <TextArea label="Tell us about your business" name="message" placeholder="What you sell or install, and where you work" className="@[31rem]:col-span-2" />
          </>
        )}

        <Honeypot />
        <SendRow purpose={kind === 'partner' ? 'partner' : 'reply'} consentError={errors.consent} error={state.status === 'error' ? state.message : undefined} pending={pending} className="@[31rem]:col-span-2">
          {kind === 'partner' ? 'Apply Now' : 'Request an Integration'}
        </SendRow>
      </div>
    </form>
  )
}

/** The end of every enquiry form: consent, what went wrong and the button. */
export function SendRow({ purpose, consentError, error, pending, className, children }: { purpose: ConsentPurpose; consentError?: string; error?: string; pending: boolean; className?: string; children: string }) {
  return (
    <div className={className}>
      <ConsentBox key={purpose} purpose={purpose} error={consentError} className="mb-5" />
      {error && (
        <p role="alert" className="mb-4 text-critical">
          {error}
        </p>
      )}
      <PrimaryCta type="submit" disabled={pending}>
        {pending ? 'Sending…' : children}
      </PrimaryCta>
    </div>
  )
}
