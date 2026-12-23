import type { HubPage } from '.'

// Copy: docs/client-brief/content/ControlHub_Website_Copy_Draft.docx, changed in three places to follow the approved
// guidance that fire panels only send events: "panels" reads "intrusion panels" in the hero and first capability, and
// the fire panel line and the first FAQ no longer promise remote control of them. That FAQ also pointed to a list of
// models, which the Integrations page does not have: it shows which types of system accept commands.
export const controlHub: HubPage = {
  name: 'ControlHub',
  description: 'Arm intrusion panels, unlock doors and sound sirens on supported devices from one screen, with every command logged. ControlHub is part of MonitoringHub.',
  hero: {
    title: 'Act on Any Site Without Being There.',
    text: 'Arm or disarm intrusion panels, unlock doors and sound sirens on supported devices, from the same screen your team uses for alerts. ControlHub brings that control into Intellve MonitoringHub, the Unified Operational Intelligence platform, with every command logged.',
    proof: ['Arm and disarm remotely', 'Doors, relays and sirens', 'Every command on record'],
    schematic: 'Each command is confirmed, sent to a supported device and logged. Fire panels only send events in.',
  },
  challenges: [
    ['Who can arm that branch tonight?', 'A panel left disarmed after closing means someone has to go back.'],
    ['Can we stop it while it’s happening?', 'By the time a guard arrives, the intruder has gone.'],
    ['Which console controls that door?', 'Doors, panels and sirens each need their own software.'],
    ['Who sent that command?', 'Remote changes made by phone or shared logins leave no trail.'],
    ['Does the siren even work?', 'Hooters and relays get tested only when something goes wrong.'],
    ['What does each callout cost?', 'Every trip to arm a panel or open a door costs time and money.'],
  ],
  compare: {
    scene: { from: ['panel', 'door', 'perimeter', 'branch'], before: ['Panel software', 'Door software', 'A test on site', 'A guard callout'], after: ['One', 'screen,', 'one log'] },
    answers: [
      [0, 'Arm the intrusion panel from any desk, on supported devices.'],
      [1, 'Sound a siren from the camera view to warn an intruder off.'],
      [2, 'Supported panels, doors and sirens on the screen your team uses for alerts.'],
      [3, 'Each command is logged with the user, time, device and action.'],
      [4, 'Send a test command without a site visit.'],
    ],
  },
  capabilities: {
    title: 'What You Can Do With ControlHub.',
    items: [
      { stage: 'Monitors', title: 'Test devices from the desk', text: 'Send a test command to a panel, relay or hooter without a site visit.', sample: ['Hooter test, gate 1', 'Passed'] },
      { stage: 'Automates', title: 'See every command', text: 'Each command is confirmed before it’s sent, and logged with who sent what, where and when.', sample: ['02:14:34, siren sounded', 'Operator'] },
      { stage: 'Resolves', art: 'shield', title: 'Arm and disarm remotely', text: 'Arm or disarm a site’s intrusion panel, or a single partition, from any desk.' },
      { stage: 'Resolves', title: 'Lock down a door', text: 'Lock or unlock doors on supported access control, such as Gallagher.', sample: ['Rear entrance door', 'Locked'] },
      { stage: 'Resolves', title: 'Sound the alarm', text: 'Trigger a hooter or siren from the camera view to warn an intruder off.', sample: ['Siren, loading bay 2', 'On'] },
      { stage: 'Resolves', title: 'Switch relay outputs', text: 'Trigger relay outputs to operate devices wired to a supported panel.', sample: ['Relay 2, floodlights', 'On'] },
    ],
  },
  how: {
    title: 'How ControlHub Works in MonitoringHub.',
    text: 'ControlHub sends commands back to the panels, doors, relays and sirens MonitoringHub already connects to, from the screen your team uses for alerts.',
    steps: [
      ['Connect', 'Link supported intrusion panels, access control, relays and hooters. No new hardware.'],
      ['Act', 'Arm, disarm, unlock or sound a siren, with a confirmation step before any command is sent.'],
      ['Prove', 'Every command is logged with the user, time, device and action.'],
    ],
    roles: [
      ['Security Head', 'Stop an incident in progress, not just watch it.'],
      ['CFO / COO', 'Fewer callouts and site visits to arm, open or test a site.'],
      ['IT / Facilities', 'Test devices remotely, with a record of every command.'],
    ],
  },
  companions: [
    ['AlarmHub', 'To know when action is needed.'],
    ['WatchHub', 'To see the site before and after you act.'],
    ['BroadcastHub', 'To tell site teams what’s been done.'],
  ],
  industries: ['banking-financial-services', 'energy-oil-utilities', 'manufacturing', 'data-centres'],
  story: {
    title: 'Where ControlHub Helps.',
    photo: '/home/banking.webp',
    situations: [
      ['Bank branches', 'Arm a branch that was left disarmed, without sending staff back.'],
      ['Plants and refineries', 'Sound a perimeter siren the moment an intrusion is confirmed on video.'],
      ['Warehouses', 'Lock a door remotely when a breach is detected after hours.'],
      ['Unmanned sites', 'Switch equipment wired to a panel relay, straight from the control room.'],
    ],
  },
  compatibility: {
    title: 'Keep Your Panels. Control Them From MonitoringHub.',
    text: 'ControlHub works with supported devices across MonitoringHub’s 120+ integrations, so the equipment you own stays in service.',
    items: [
      { title: 'Intrusion panels', text: 'Arm, disarm and siren commands on supported panels, including Ajax.', brands: ['Ajax'] },
      { title: 'Access control', text: 'Lock and unlock doors, including Gallagher.', brands: ['Gallagher'] },
      { title: 'Relays and hooters', text: 'Relay outputs on supported panels, and hooters attached to cameras.', brands: [] },
      { title: 'Fire alarm panels', text: 'Events into MonitoringHub only. Fire panels don’t take remote commands.', brands: [] },
    ],
    cta: 'Check Device Compatibility',
  },
  why: {
    title: 'Control With Accountability.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '600,000+ cameras, sensors and devices monitored by Intellve.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Control by role', 'Role-based permissions, down to individual actions, decide who can send which commands.'],
      ['Every command on record', 'Audit logs that can’t be edited, with the user, time, device and action.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show who changed a site’s security status, and when.',
  },
  faqs: [
    ['Which devices can ControlHub control?', 'Supported intrusion panels, door controllers, relays and hooters. Fire panels send events only. The Integrations page shows which types of system accept commands.'],
    ['Can anyone send a command?', 'No. Role-based permissions decide who can control which devices, and every command needs a confirmation.'],
    ['Is every command recorded?', 'Yes. Each command is logged with the user, time, device and action sent.'],
    ['Do we need new hardware?', 'No. ControlHub works with the supported panels, doors and relays you already have.'],
    ['Can we use ControlHub on its own?', 'Yes. Each Hub is licensed separately. ControlHub pairs naturally with AlarmHub and WatchHub.'],
    ['How long does it take to set up?', 'It depends on your devices and site count. Supported devices are linked once, and sites can be added in phases.'],
  ],
  closing: {
    title: 'Ready to Act on Every Site, Remotely?',
    text: 'Tell us which panels and doors you run. We’ll show you ControlHub in MonitoringHub.',
  },
}
