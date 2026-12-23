import type { RoleSlug } from '.'

/** The headline result per role, and how to read its drawing. Figures and labels: section 07 of each role draft. */
export const captions: Record<RoleSlug, { figure: string; label: string; schematic: string }> = {
  'security-head': { figure: '60 seconds', label: 'Alert response, down from 1 hour', schematic: 'An alert at any site reaches command, which answers it by SOP in 60 seconds. Sample layout.' },
  'cfo-coo': { figure: '40%', label: 'Lower insurance premiums', schematic: 'Every branch reports to one audit record. The bars fall by 40%, as this network’s insurance premiums did. Sample layout.' },
  'it-facilities-lead': { figure: 'Every device', label: 'Health monitored continuously', schematic: 'Devices keep their own protocols. One gateway turns them into one live view of device health. Sample layout.' },
}
