'use server'

import config from '@payload-config'
import { after } from 'next/server'
import { getPayload } from 'payload'

import { enquiryTypes, notSent, partnerTypes, type EnquiryKind, type EnquiryState } from '@/lib/enquiries'
import { notifyTeam } from '@/lib/enquiry-email'
import { readPhone } from '@/lib/phone'

const sent: Record<EnquiryKind, string> = {
  contact: 'Thank you. We’ve received your message and will get back to you soon.',
  partner: 'Thank you. We’ve received your application and will be in touch soon.',
  integration: 'Thank you. We’ve received your request and will be in touch soon.',
}

const isOneOf = (options: readonly string[], value: string) => options.includes(value)

export async function submitEnquiry(kind: EnquiryKind, _previous: EnquiryState, form: FormData): Promise<EnquiryState> {
  const text = (key: string, max = 200) => String(form.get(key) ?? '').trim().slice(0, max)

  if (text('website')) return { status: 'sent', message: sent.contact }

  const type = kind === 'contact' ? text('type') : kind === 'partner' ? 'Partner application' : 'Integration request'
  const [name, email, company, partnerType] = ['name', 'email', 'company', 'partnerType'].map((key) => text(key))

  const { phone, error: phoneError } = readPhone(form)

  const errors: EnquiryState['errors'] = {}
  if (kind === 'contact' && !isOneOf(enquiryTypes, type)) errors.type = 'Choose what you’re contacting us about.'
  if (!name) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter an email address, such as name@company.com.'
  if (!company && type !== 'Careers') errors.company = 'Enter your company name.'
  if (phoneError) errors.phone = phoneError
  if (kind === 'partner' && !isOneOf(partnerTypes, partnerType)) errors.partnerType = 'Choose how you want to partner.'
  if (Object.keys(errors).length) return { status: 'error', message: 'Check the highlighted fields.', errors }

  try {
    const payload = await getPayload({ config })
    const answers = {
      name,
      email,
      company: company || 'Not given',
      partnerType,
      phone,
      role: text('role'),
      industry: text('industry'),
      sites: text('sites', 12),
      hubs: form.getAll('hubs').map(String).slice(0, 12).join(', ').slice(0, 200),
      brands: text('brands', 500),
      country: text('country'),
      systemType: text('systemType'),
      brand: text('brand'),
      model: text('model'),
      devices: text('devices', 12),
      message: text('message', 3000),
    }
    if (type === 'Careers') {
      const { phone, message } = answers
      const { id } = await payload.create({ collection: 'career-enquiries', data: { name, email, company, phone, message } })
      after(() => notifyTeam(payload, 'career-enquiries', id, type, answers))
    } else {
      const { id } = await payload.create({ collection: 'enquiries', data: { type, ...answers } })
      after(() => notifyTeam(payload, 'enquiries', id, type, answers))
    }
  } catch (error) {
    console.error('Enquiry could not be saved', error)
    return { status: 'error', message: notSent }
  }

  return {
    status: 'sent',
    message:
      type === 'Request a demo'
        ? 'Thank you. We’ve received your request and will be in touch to arrange your demo.'
        : sent[kind],
  }
}
