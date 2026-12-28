import { siteConfig } from '@/lib/site-config'

// Options come from the Contact, Partners and Integrations copy drafts.
export const enquiryTypes = ['Request a demo', 'Sales enquiry', 'Partnership', 'Existing customer', 'Careers', 'Other'] as const

/** The Contact page's six choices, with the #fragment that opens it with one already chosen. */
export const contactRoutes: readonly { type: (typeof enquiryTypes)[number]; id: string; text: string; /** The example in the empty message box. */ hint: string }[] = [
  { type: 'Request a demo', id: 'demo', text: 'See MonitoringHub on your own systems.', hint: 'Anything you’d like the demo to cover' },
  { type: 'Sales enquiry', id: 'sales', text: 'Ask about a project, your sites or which Hubs fit.', hint: 'Your project, and what you’d like to know' },
  { type: 'Partnership', id: 'partnerships', text: 'For OEMs, resellers and integrators who want to work with us.', hint: 'What you sell or install, and where you work' },
  { type: 'Existing customer', id: 'support', text: 'For teams already running MonitoringHub or Intellve ICCC.', hint: 'What you need help with, and at which site' },
  { type: 'Careers', id: 'careers', text: 'Ask about working at Intellve.', hint: 'What you do, and what you’d like to work on' },
  { type: 'Other', id: 'other', text: 'Anything else you’d like to ask.', hint: 'What you’d like to ask or tell us' },
]

export const partnerTypes = ['OEM or technology partner', 'Channel partner or distributor', 'System integrator or consultant'] as const

export const systemTypes = ['Cameras & VMS', 'Intrusion Alarms', 'Access Control', 'Fire Alarms', 'RTUs & Sensors', 'Video Analytics', 'Notifications', 'Other'] as const

/** What every form says when it could not be sent. The phone number stays on one line. */
export const notSent = `We could not send this. Please email ${siteConfig.email} or call ${siteConfig.phone.replaceAll(' ', '\u00a0')}.`

/** Said in place of the page a visitor came from when there wasn't one. */
export const directVisit = 'Direct visit to this page'

/** What a form asks consent for. The box beside it and the record in the email use the same words. */
export const consentPurposes = {
  demo: 'arrange my demo',
  reply: 'reply to me',
  partner: 'assess my application and reply to me',
  careers: 'assess my job application and reply to me',
} as const
export type ConsentPurpose = keyof typeof consentPurposes

export const contactPurpose = (type: string): ConsentPurpose => (type === 'Request a demo' ? 'demo' : type === 'Careers' ? 'careers' : 'reply')

/** Shown on the privacy policy, and kept with each consent, so it is clear which version someone agreed to. */
export const privacyUpdated = '28 December 2026'

export const consentMissing = 'Tick the box so that we can use your details.'
export const gaveConsent = (form: FormData) => form.get('consent') === 'yes'
export const consentRecord = (purpose: ConsentPurpose) => `Agreed that Intellve may use these details to “${consentPurposes[purpose]}” (Privacy Policy of ${privacyUpdated})`

export type EnquiryKind = 'contact' | 'partner' | 'integration'

export type EnquiryState = {
  status: 'idle' | 'sent' | 'error'
  message?: string
  errors?: Partial<Record<'type' | 'name' | 'email' | 'company' | 'phone' | 'partnerType' | 'territory' | 'resume' | 'consent', string>>
}
