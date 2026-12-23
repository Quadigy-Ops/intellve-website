import type { RoleSlug } from '.'

/** The headline result per role, and how to read its drawing. Figures and labels: section 07 of each role draft. */
export const captions: Record<RoleSlug, { figure: string; label: string; key: string }> = {
  'security-head': { figure: '60 seconds', label: 'Alert response, down from 1 hour', key: 'The dial is the old hour. The blue mark is the response now.' },
  'cfo-coo': { figure: '40%', label: 'Lower insurance premiums', key: 'The full sheet is the old premium. The blue part is no longer paid.' },
  'it-facilities-lead': { figure: 'Every device', label: 'Health monitored continuously', key: 'The amber mark is an offline device, found and flagged. Sample layout.' },
}
