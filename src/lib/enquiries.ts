// Options come from the Contact, Partners and Integrations copy drafts.
export const enquiryTypes = ['Request a demo', 'Sales enquiry', 'Partnership', 'Existing customer', 'Careers', 'Other'] as const

/** The Contact page's six choices, with the #fragment that opens it with one already chosen. */
export const contactRoutes: readonly { type: (typeof enquiryTypes)[number]; id: string; text: string }[] = [
  { type: 'Request a demo', id: 'demo', text: 'See MonitoringHub on your own systems.' },
  { type: 'Sales enquiry', id: 'sales', text: 'Ask about a project, your sites or which Hubs fit.' },
  { type: 'Partnership', id: 'partnerships', text: 'For OEMs, resellers and integrators who want to work with us.' },
  { type: 'Existing customer', id: 'support', text: 'For teams already running MonitoringHub or Intellve ICCC.' },
  { type: 'Careers', id: 'careers', text: 'Ask about working at Intellve.' },
  { type: 'Other', id: 'other', text: 'Anything else you’d like to ask.' },
]

export const partnerTypes = ['OEM or technology partner', 'Channel partner or distributor', 'System integrator or consultant'] as const

export const systemTypes = ['Cameras & VMS', 'Intrusion Alarms', 'Access Control', 'Fire Alarms', 'RTUs & Sensors', 'Video Analytics', 'Notifications', 'Other'] as const

export type EnquiryKind = 'contact' | 'partner' | 'integration'

export type EnquiryState = {
  status: 'idle' | 'sent' | 'error'
  message?: string
  errors?: Partial<Record<'type' | 'name' | 'email' | 'company' | 'partnerType', string>>
}
