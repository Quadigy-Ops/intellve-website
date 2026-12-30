'use server'

import config from '@payload-config'
import { after } from 'next/server'
import { getPayload } from 'payload'

import { isBot } from '@/lib/bot-check'
import { consentMissing, consentRecord, gaveConsent, notSent, type EnquiryState } from '@/lib/enquiries'
import { notifyTeam } from '@/lib/enquiry-email'
import { readPhone } from '@/lib/phone'
import { submissionDetails } from '@/lib/submission-details'

export async function requestDemo(_previous: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Bots are thanked too, so they don't learn that nothing was saved.
  if (await isBot()) return { status: 'sent' }

  const text = (key: string, max = 200) => String(form.get(key) ?? '').trim().slice(0, max)

  // Honeypot: people never see this field, many bots fill it.
  if (text('website')) return { status: 'sent' }

  const name = text('name')
  const email = text('email')
  const company = text('company')
  const { phone, error: phoneError } = readPhone(form)

  const errors: EnquiryState['errors'] = {}
  if (!name) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter an email address, such as name@company.com.'
  }
  if (!company) errors.company = 'Enter your company name.'
  if (phoneError) errors.phone = phoneError
  if (!gaveConsent(form)) errors.consent = consentMissing
  if (Object.keys(errors).length) {
    return { status: 'error', message: 'Check the highlighted fields.', errors }
  }

  const sites = Number.parseInt(text('sites'), 10)

  try {
    const payload = await getPayload({ config })
    const details = await submissionDetails(form)
    const answers = {
      name,
      email,
      company,
      phone,
      role: text('role'),
      industry: text('industry'),
      brands: text('brands', 500),
      message: text('message', 3000),
    }
    const hubs = form.getAll('hubs').map(String).slice(0, 12)
    const { id } = await payload.create({
      collection: 'demo-requests',
      data: { ...answers, ...details, sites: sites > 0 ? sites : undefined, hubs },
    })
    after(() =>
      notifyTeam(payload, 'demo-requests', id, 'Request a demo', {
        ...answers,
        ...details,
        consent: consentRecord('demo'),
        sites: sites > 0 ? String(sites) : '',
        hubs: hubs.join(', '),
      }),
    )
  } catch (error) {
    console.error('Demo request could not be saved', error)
    return { status: 'error', message: notSent }
  }

  return { status: 'sent' }
}
