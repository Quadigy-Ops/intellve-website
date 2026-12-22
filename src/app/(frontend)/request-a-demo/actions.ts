'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

import { siteConfig } from '@/lib/site-config'

export type DemoState = {
  status: 'idle' | 'sent' | 'error'
  message?: string
  errors?: Partial<Record<'name' | 'email' | 'company', string>>
}

export async function requestDemo(_previous: DemoState, form: FormData): Promise<DemoState> {
  const text = (key: string, max = 200) => String(form.get(key) ?? '').trim().slice(0, max)

  // Honeypot: people never see this field, many bots fill it.
  if (text('website')) return { status: 'sent' }

  // The short form on product pages splits the name into two fields.
  const name = [text('name'), text('lastName')].filter(Boolean).join(' ')
  const email = text('email')
  const company = text('company')

  const errors: DemoState['errors'] = {}
  if (!text('name')) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter an email address, such as name@company.com.'
  }
  if (!company) errors.company = 'Enter your company name.'
  if (Object.keys(errors).length) {
    return { status: 'error', message: 'Check the highlighted fields.', errors }
  }

  const sites = Number.parseInt(text('sites'), 10)

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'demo-requests',
      data: {
        name,
        email,
        company,
        phone: text('phone', 30),
        role: text('role'),
        industry: text('industry'),
        sites: sites > 0 ? sites : undefined,
        hubs: form.getAll('hubs').map(String).slice(0, 12),
        brands: text('brands', 500),
        message: text('message', 3000),
      },
    })
  } catch (error) {
    console.error('Demo request could not be saved', error)
    return {
      status: 'error',
      message: `We could not send your request. Please email ${siteConfig.email} or call ${siteConfig.phone}.`,
    }
  }

  return { status: 'sent' }
}
