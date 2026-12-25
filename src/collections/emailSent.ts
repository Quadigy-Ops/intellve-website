import type { CheckboxField } from 'payload'

/** Whether the team was emailed about a form. Set by `notifyTeam`; unticked means the email failed, or was never tried. */
export const emailSent: CheckboxField = {
  name: 'emailSent',
  label: 'Email sent',
  type: 'checkbox',
  defaultValue: false,
  admin: { readOnly: true, position: 'sidebar', description: 'If unticked, nobody was emailed about this one. Contact the visitor from here.' },
}
