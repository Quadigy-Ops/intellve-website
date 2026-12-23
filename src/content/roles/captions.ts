import type { RoleSlug } from '.'

/** The headline result per role, and how to read its two drawings: `key` on the overview, `schematic` on the role page. Figures and labels: section 07 of each role draft. */
export const captions: Record<RoleSlug, { figure: string; label: string; key: string; schematic: string }> = {
  'security-head': { figure: '60 seconds', label: 'Alert response, down from 1 hour', key: 'The dial is the old hour. The blue mark is the response now.', schematic: 'An alert at any site reaches command, which answers it by SOP in 60 seconds. Sample layout.' },
  'cfo-coo': { figure: '40%', label: 'Lower insurance premiums', key: 'The full sheet is the old premium. The blue part is no longer paid.', schematic: 'Every branch reports to one audit record. The bars fall by 40%, as this network’s insurance premiums did. Sample layout.' },
  'it-facilities-lead': { figure: 'Every device', label: 'Health monitored continuously', key: 'The amber mark is an offline device, found and flagged. Sample layout.', schematic: 'Devices keep their own protocols. One gateway turns them into one live view of device health. Sample layout.' },
}
