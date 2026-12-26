'use client'

import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { roleOptions } from '@/app/(frontend)/request-a-demo/demo-form'
import { NextSteps } from '@/components/contact/next-steps'
import { ResumeField } from '@/components/contact/resume-field'
import { RouteChoice } from '@/components/contact/route-choice'
import { MOST, SiteField } from '@/components/contact/site-field'
import { SiteCount } from '@/components/contact/site-count'
import { SendRow } from '@/components/site/enquiry-form'
import { Choice, Field, Honeypot, Select, TextArea } from '@/components/site/form-fields'
import { HubPicker, hubNames } from '@/components/site/hub-picker'
import { PhoneField } from '@/components/site/phone-field'
import { useEnquiry } from '@/components/site/use-enquiry'
import { SecondaryCta } from '@/components/ui/intellve-ui'
import { contactPurpose, contactRoutes } from '@/lib/enquiries'
import { leave, swap } from '@/lib/motion-presets'
import { featuredIndustries, otherIndustries } from '@/lib/navigation'

const industries = [...featuredIndustries, ...otherIndustries]
const anchors = Object.fromEntries(contactRoutes.map(({ id, type }) => [id, type]))
const grow = { initial: { height: 0, opacity: 0 }, animate: { height: 'auto', opacity: 1 }, exit: { height: 0, opacity: 0 }, transition: swap }

function estate(count: number, company: string) {
  if (!count) return 'Every square is one of your sites.'
  return `${company ? `${company}’s` : 'Your'} ${count === 1 ? 'site' : `${count.toLocaleString('en-IN')} sites`}, in one place.`
}

/** The contact form, beside a drawing of the sites it describes. */
export function ContactForm() {
  const { state, errors, pending, type, pick, sentRef, form } = useEnquiry('contact', anchors)
  const [sites, setSites] = useState('')
  const [told, setTold] = useState({ company: '', industry: '' })
  const [hubs, setHubs] = useState<string[]>([])

  const sent = state.status === 'sent'
  const demo = type === 'Request a demo'
  const careers = type === 'Careers'
  // Partners and job applicants have no sites to describe.
  const hasSites = type !== 'Partnership' && !careers
  const count = hasSites ? Math.max(0, Math.floor(Number(sites)) || 0) : 0
  const photo = hasSites ? industries.find(({ label }) => label === told.industry)?.image : undefined
  const each = Math.round(count / MOST)
  const caption =
    count > MOST
      ? `Each square stands for ${each > 1 ? `about ${each.toLocaleString('en-IN')} sites` : 'one or two sites'}.`
      : count && (demo || !type)
        ? 'A demo is built around the sites, equipment and role you tell us about.'
        : count
          ? 'Whatever brands they run.'
          : 'Set how many you have, and they all connect here.'

  return (
    <form
      {...form}
      onChange={(event) => {
        const data = new FormData(event.currentTarget)
        setTold({ company: String(data.get('company') ?? ''), industry: String(data.get('industry') ?? '') })
      }}
      className="relative grid overflow-clip rounded-xl edge-gradient lg:grid-cols-[1.08fr_1fr] xl:max-[90rem]:grid-cols-[1.2fr_1fr] lg:grid-rows-[auto_1fr]"
    >
      {/* Where links such as /contact#demo land. The form reads which one was followed. */}
      {contactRoutes.map(({ id }) => (
        <span key={id} id={id} className="absolute top-0" />
      ))}

      {sent ? (
        <div className="p-6 sm:p-10 lg:row-span-2 lg:p-12">
          <p ref={sentRef} tabIndex={-1} role="status" className="max-w-[24ch] font-heading text-h2 text-balance outline-none">
            {state.message}
          </p>
          <h2 className="mt-14 mb-7 text-h3">What Happens Next.</h2>
          <NextSteps demo={demo} />
        </div>
      ) : (
        <div className="p-6 sm:p-10 lg:p-12 lg:pb-0">
          <h2 className="text-h2">Tell Us What You Need.</h2>
          <p className="mt-3 max-w-[52ch] text-muted-foreground">
            Choose what you’re contacting us about and share a few details, so the right person gets back to you.
          </p>
          <RouteChoice value={type} onChange={pick} error={errors.type} className="mt-8" />
        </div>
      )}

      <div className="relative isolate border-border bg-background max-lg:border-y lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-l">
        <div className="lg:top-20 lg:max-xl:[@media(min-height:53rem)]:sticky xl:[@media(min-height:47rem)]:sticky">
          <div className="relative isolate h-[19rem] sm:h-[24rem] lg:h-[clamp(19rem,40svh,27rem)]">
            <AnimatePresence>
              {photo && (
                <motion.div key={photo} aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1, transition: swap }} exit={{ opacity: 0, transition: leave }} className="absolute inset-0 -z-10 mask-b-from-30%">
                  <Image src={photo} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-35" />
                </motion.div>
              )}
            </AnimatePresence>
            <SiteField sites={count} hubs={hubNames.map((hub) => demo && hubs.includes(hub))} sent={sent} />
            <Image src="/monitoringhub/mark.png" alt="" width={48} height={25} className="absolute top-1/2 left-1/2 -translate-1/2" />
          </div>

          <div className="p-6 pt-2 sm:px-10 sm:pb-10 lg:px-12">
            {hasSites ? (
              <>
                <p className="font-heading text-h3">{estate(count, told.company.trim())}</p>
                <p className="mt-1.5 text-muted-foreground">{caption}</p>
                {!sent && (
                  <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-[1fr_1.55fr] xl:max-[90rem]:grid-cols-[1fr_1.1fr] lg:max-xl:grid-cols-1">
                    <SiteCount value={sites} onChange={setSites} />
                    <Select label="Industry" name="industry" options={[...industries.map(({ label }) => label), 'Other']} />
                    <AnimatePresence initial={false}>
                      {demo && (
                        <motion.div {...grow} className="-mx-1 -mb-1 overflow-hidden px-1 pb-1 sm:col-span-full">
                          <Field label="Which camera and alarm brands do you run?" name="brands" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </>
            ) : type === 'Partnership' ? (
              <>
                <p className="font-heading text-h3">Partner With Intellve.</p>
                <p className="mt-1.5 mb-6 max-w-[48ch] text-muted-foreground">OEMs, resellers and integrators can apply through the Partner Program.</p>
                {!sent && <SecondaryCta href="/partners">See Partner Program</SecondaryCta>}
              </>
            ) : (
              <>
                <p className="font-heading text-h3">Work at Intellve.</p>
                <p className="mt-1.5 max-w-[48ch] text-muted-foreground">Tell us what you do and what you’d like to work on.</p>
              </>
            )}
          </div>
        </div>
      </div>

      {!sent && (
        <div className="p-6 sm:p-10 lg:p-12 lg:pt-10">
          <div className="@container">
            <div className="grid gap-5 @[31rem]:grid-cols-2">
              <Field label="Full name" name="name" autoComplete="name" required error={errors.name} />
              {/* Applicants write for themselves: no company, their own email, and a number HR can call. */}
              {!careers && <Field label="Company" name="company" autoComplete="organization" required error={errors.company} />}
              <Field
                label={careers ? 'Email' : 'Work email'}
                name="email"
                type="email"
                autoComplete="email"
                required
                error={errors.email}
                {...(careers && { placeholder: 'name@example.com' })}
              />
              <PhoneField wide={careers} required={careers} error={errors.phone} />
              {hasSites && <Choice even type="radio" label="Your role" name="role" options={roleOptions} className="@[31rem]:col-span-2" />}
              <AnimatePresence initial={false}>
                {demo && (
                  <motion.div {...grow} className="-mx-1 overflow-hidden px-1 @[31rem]:col-span-2">
                    <HubPicker inline value={hubs} onChange={setHubs} />
                  </motion.div>
                )}
              </AnimatePresence>
              <TextArea label="Message" name="message" placeholder={contactRoutes.find((route) => route.type === type)?.hint ?? 'What you’d like to ask or tell us'} className="@[31rem]:col-span-2" />
              <AnimatePresence initial={false}>
                {careers && (
                  <motion.div {...grow} className="-m-1 overflow-hidden p-1 @[31rem]:col-span-2">
                    <ResumeField answer={state} />
                  </motion.div>
                )}
              </AnimatePresence>
              <Honeypot />
              <SendRow purpose={contactPurpose(type)} consentError={errors.consent} error={state.status === 'error' ? state.message : undefined} pending={pending} className="@[31rem]:col-span-2">
                Send My Request
              </SendRow>
            </div>
          </div>
        </div>
      )}
    </form>
  )
}
