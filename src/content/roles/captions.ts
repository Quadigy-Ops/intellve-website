import type { RoleSlug } from '.'

/** The headline result per role, whose it is, and how to read its drawing. Figures and labels: section 07 of each role draft. */
export const captions: Record<RoleSlug, { figure: string; label: string; source: string; schematic: string }> = {
  'security-head': { figure: '60 seconds', label: 'Alert response, down from 1 hour', source: 'at one financial network', schematic: 'An alert at any site reaches command, which answers it by SOP in 60 seconds. Creative illustration.' },
  'cfo-coo': { figure: '40%', label: 'Lower insurance premiums', source: 'at one 3,500-branch network', schematic: 'Every branch reports to one audit record. The bars fall by 40%, as this network’s insurance premiums did. Creative illustration.' },
  'it-facilities-lead': { figure: 'Every device', label: 'Health monitored continuously', source: 'across 16 Bisleri plants', schematic: 'Devices keep their own protocols. One gateway turns them into one live view of device health. Creative illustration.' },
}
