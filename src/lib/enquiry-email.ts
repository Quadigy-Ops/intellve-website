import type { Payload } from 'payload'

import type { Resume } from '@/lib/resume'
import { siteConfig } from '@/lib/site-config'

// Who is told about each form. Used only on the server, so these addresses never reach a visitor's browser.
const team = [siteConfig.email, '2020imaging2014@gmail.com']
const careers = ['hr@intellve.com']
/** The agency's copy of every form, to check that they keep working. Permanent: remove it only when the client asks, or when the agency stops working with them. */
const agency = ['team.socialsalad@gmail.com']

const labels = {
  name: 'Name',
  company: 'Company',
  email: 'Email',
  phone: 'Phone',
  role: 'Role',
  sites: 'Number of sites',
  industry: 'Industry',
  hubs: 'Hubs of interest',
  brands: 'Camera and alarm brands',
  partnerType: 'Partner type',
  territory: 'Territory you want to represent',
  systemType: 'System type',
  brand: 'Brand',
  model: 'Model and firmware',
  devices: 'Number of devices',
  message: 'Message',
}

/** Under their own heading, for every form. Filled in by `submissionDetails`, and `consentRecord` for the consent. */
const detailLabels = {
  submittedAtIst: 'Submitted',
  consent: 'Consent',
  locationLabel: 'Location (approximate, from IP)',
  cameFrom: 'Came from',
  formPage: 'Form page',
}

type Answers = { name: string; email: string } & Partial<Record<keyof typeof labels | keyof typeof detailLabels, string>>
type Row = readonly [label: string, value: string]

const escape = (text: string) => text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`)
const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim()

const line = ([label, value]: Row) => `${label}: ${value}`
const table = (rows: Row[]) =>
  `<table style="width:100%;border-collapse:collapse">${rows
    .map(([label, value]) => `<tr><th style="width:190px;padding:10px 16px 10px 0;border-top:1px solid #d9dcea;text-align:left;vertical-align:top;font-weight:normal;color:#5a6188">${label}</th><td style="padding:10px 0;border-top:1px solid #d9dcea;white-space:pre-wrap;word-break:break-word">${escape(value)}</td></tr>`)
    .join('')}</table>`

/** The email itself. Sites and industry say "Not given" where a form asks for them, so a gap reads as an answer and not a fault. */
export function enquiryEmail(type: string, answers: Answers, record: string, hasResume = false) {
  const { name, email, company, sites, industry } = answers
  const describesSites = ['Request a demo', 'Sales enquiry', 'Existing customer', 'Other'].includes(type)
  const rows = Object.entries(labels).flatMap(([key, label]) => {
    const value = answers[key as keyof Answers] || (describesSites && (key === 'sites' || key === 'industry') ? 'Not given' : '')
    return value ? [[label, value] as const] : []
  })
  const details = Object.entries(detailLabels).map(([key, label]): Row => [label, answers[key as keyof Answers] || 'Not available'])
  const note =
    type !== 'Careers'
      ? ''
      : hasResume
        ? 'Note: The attached resume is stored on the website server for up to 365 days and then automatically deleted. Please save a copy to the HR system if you need it longer.'
        : 'Note: No resume was attached to this application.'
  const summary = [company || name, sites && `${sites} ${sites === '1' ? 'site' : 'sites'}`, industry]

  return {
    subject: oneLine(`${type}: ${summary.filter(Boolean).join(', ')}`),
    replyTo: email,
    text: [`${type} from intellve.com`, '', ...rows.map(line), '', 'Submission details', ...details.map(line), ...(note && ['', note]), '', `Reply to this email to answer ${name}.`, `Saved at ${record}`].join('\n'),
    html: `<div style="max-width:600px;font:16px/1.5 Arial,sans-serif;color:#1a2048">
<h1 style="margin:0 0 16px;font-size:20px">${escape(type)}</h1>
${table(rows)}
<h2 style="margin:24px 0 12px;font-size:16px">Submission details</h2>
${table(details)}${note && `\n<p style="margin:20px 0 0">${note}</p>`}
<p style="margin:20px 0 0;color:#5a6188">Reply to this email to answer ${escape(name)}. <a href="${record}" style="color:#0b6f92">Open the saved enquiry</a></p>
</div>`,
  }
}

/**
 * Tells the team about a saved enquiry. It never throws: the enquiry is already in the database, so a failed email is
 * logged, its "Email sent" box in the admin stays unticked, and the visitor is still thanked.
 */
export async function notifyTeam(payload: Payload, collection: 'enquiries' | 'demo-requests' | 'career-enquiries', id: number | string, type: string, answers: Answers, resume?: Resume) {
  const record = `${siteConfig.url}${payload.config.routes.admin}/collections/${collection}/${id}`
  if (!process.env.RESEND_API_KEY) {
    console.warn(`No email sent for ${record}: RESEND_API_KEY is not set`)
    return
  }
  // For trying the forms without writing to the client: everything goes to this one address.
  const testTo = process.env.ENQUIRY_TEST_TO
  try {
    await payload.sendEmail({
      ...enquiryEmail(type, answers, record, Boolean(resume)),
      ...(resume && { attachments: [{ filename: resume.filename, content: resume.content.toString('base64'), encoding: 'base64' }] }),
      ...(testTo ? { to: testTo } : { to: type === 'Careers' ? careers : team, bcc: agency }),
    })
  } catch (error) {
    console.error(`Email failed for ${record}`, error)
    return
  }
  try {
    await payload.update({ collection, id, data: { emailSent: true } })
  } catch (error) {
    console.error(`Email sent, but could not be marked as sent, for ${record}`, error)
  }
}
