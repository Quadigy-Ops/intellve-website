'use server'

import config from '@payload-config'
import { after } from 'next/server'
import { getPayload } from 'payload'

import { isBot } from '@/lib/bot-check'
import { consentMissing, consentRecord, contactPurpose, enquiryTypes, gaveConsent, notSent, partnerTypes, type EnquiryKind, type EnquiryState } from '@/lib/enquiries'
import { notifyTeam } from '@/lib/enquiry-email'
import { readPhone } from '@/lib/phone'
import { deleteResume, readResume, storeResume } from '@/lib/resume'
import { chosenResume, resumeError } from '@/lib/resume-rules'
import { submissionDetails } from '@/lib/submission-details'

const sent: Record<EnquiryKind, string> = {
  contact: 'Thank you. We’ve received your message and will get back to you soon.',
  partner: 'Thank you. We’ve received your application and will be in touch soon.',
  integration: 'Thank you. We’ve received your request and will be in touch soon.',
}

const isOneOf = (options: readonly string[], value: string) => options.includes(value)

export async function submitEnquiry(kind: EnquiryKind, _previous: EnquiryState, form: FormData): Promise<EnquiryState> {
  const bot = await isBot()
  const text = (key: string, max = 200) => String(form.get(key) ?? '').trim().slice(0, max)
  const type = kind === 'contact' ? text('type') : kind === 'partner' ? 'Partner application' : 'Integration request'
  const done: EnquiryState = {
    status: 'sent',
    message:
      type === 'Request a demo'
        ? 'Thank you. We’ve received your request and will be in touch to arrange your demo.'
        : sent[kind],
  }

  // Bots are thanked too, so they don't learn that nothing was saved.
  if (bot) return done
  if (text('website')) return { status: 'sent', message: sent.contact }

  const [name, email, company, partnerType] = ['name', 'email', 'company', 'partnerType'].map((key) => text(key))

  const territory = kind === 'partner' ? text('territory', 120) : ''
  const { phone, error: phoneError } = readPhone(form)
  const applying = type === 'Careers'

  const errors: EnquiryState['errors'] = {}
  if (kind === 'contact' && !isOneOf(enquiryTypes, type)) errors.type = 'Choose what you’re contacting us about.'
  if (!name) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = `Enter an email address, such as name@${applying ? 'example' : 'company'}.com.`
  if (!company && !applying) errors.company = 'Enter your company name.'
  if (phoneError) errors.phone = phoneError
  else if (applying && !phone) errors.phone = 'Enter your phone number.'
  if (kind === 'partner' && !isOneOf(partnerTypes, partnerType)) errors.partnerType = 'Choose how you want to partner.'
  if (kind === 'partner' && !territory) errors.territory = 'Enter the territory you want to represent.'
  // Only a job application takes a file. Any other form's is ignored.
  const file = applying ? chosenResume(form) : undefined
  const resume = file && (await readResume(file))
  if (file && !resume) errors.resume = resumeError
  if (!gaveConsent(form)) errors.consent = consentMissing
  if (Object.keys(errors).length) return { status: 'error', message: 'Check the highlighted fields.', errors }

  let kept: Awaited<ReturnType<typeof storeResume>> | undefined
  try {
    const payload = await getPayload({ config })
    const details = await submissionDetails(form)
    const consent = consentRecord(kind === 'contact' ? contactPurpose(type) : kind === 'partner' ? 'partner' : 'reply')
    const answers = {
      name,
      email,
      company: applying ? '' : company, // Applicants aren't asked for one.
      partnerType,
      phone,
      role: text('role'),
      industry: text('industry'),
      sites: text('sites', 12),
      hubs: form.getAll('hubs').map(String).slice(0, 12).join(', ').slice(0, 200),
      brands: text('brands', 500),
      territory,
      systemType: text('systemType'),
      brand: text('brand'),
      model: text('model'),
      devices: text('devices', 12),
      message: text('message', 3000),
    }
    if (applying) {
      const { phone, message } = answers
      if (resume) kept = await storeResume(resume)
      const { id } = await payload.create({ collection: 'career-enquiries', data: { name, email, phone, message, ...kept, ...details } })
      after(() => notifyTeam(payload, 'career-enquiries', id, type, { ...answers, ...details, consent }, resume))
    } else {
      const { id } = await payload.create({ collection: 'enquiries', data: { type, ...answers, ...details } })
      after(() => notifyTeam(payload, 'enquiries', id, type, { ...answers, ...details, consent }))
    }
  } catch (error) {
    console.error('Enquiry could not be saved', error)
    // No file is kept without the application it belongs to.
    if (kept) await deleteResume(kept.resumePathname).catch((failure) => console.error('Resume could not be deleted', failure))
    return { status: 'error', message: notSent }
  }

  return done
}
