// Options come from the Contact, Partners and Integrations copy drafts.
export const enquiryTypes = ['Request a demo', 'Sales enquiry', 'Partnership', 'Existing customer', 'Careers', 'Other'] as const

export const partnerTypes = ['OEM or technology partner', 'Channel partner or distributor', 'System integrator or consultant'] as const

export const systemTypes = ['Cameras & VMS', 'Intrusion Alarms', 'Access Control', 'Fire Alarms', 'RTUs & Sensors', 'Video Analytics', 'Notifications', 'Other'] as const

export type EnquiryKind = 'contact' | 'partner' | 'integration'

export type EnquiryState = {
  status: 'idle' | 'sent' | 'error'
  message?: string
  errors?: Partial<Record<'type' | 'name' | 'email' | 'company' | 'partnerType', string>>
}
