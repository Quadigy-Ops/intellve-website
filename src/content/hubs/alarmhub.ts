import type { HubPage } from '.'

// Copy: docs/client-brief/content/AlarmHub_Website_Copy_Draft.docx.
export const alarmHub: HubPage = {
  name: 'AlarmHub',
  description: 'AlarmHub filters out routine events, puts real alerts first and guides your team through each response, with every step on record in MonitoringHub.',
  hero: {
    title: 'The Alerts That Matter. Handled Right.',
    text: 'When thousands of events arrive, AlarmHub filters out the routine ones, puts real alerts first and guides your team through each response. Every step is kept on record in Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['Real alerts first', 'The same procedure at every site', 'Every step on record'],
    schematic: 'Routine events stop at your rules. The real alert goes through, with its procedure to follow.',
  },
  challenges: [
    ['Which alert is real?', 'Hundreds of routine events a day bury the intrusion that matters.'],
    ['Who’s handling this one?', 'Alerts pile up on one operator while others sit idle.'],
    ['Did they follow the procedure?', 'Each site and each shift handles alarms its own way.'],
    ['Why did nobody escalate?', 'An unanswered alert waits until someone happens to notice.'],
    ['Can I prove what happened?', 'Responses live in phone calls and registers, not on record.'],
    ['What do false alarms cost us?', 'Every false dispatch takes a guard’s time, a site visit or a callout.'],
  ],
  compare: {
    scene: { from: ['panel', 'camera', 'door', 'perimeter'], before: ['One busy operator', 'A phone call', 'A paper register', 'Nobody, until noticed'], after: ['One', 'prioritised', 'queue'] },
    answers: [
      [0, 'Rules, thresholds and schedules filter out the routine events.'],
      [1, 'Alerts are spread across online operators by workload.'],
      [2, 'Each alert type carries its own procedure.'],
      [3, 'Unhandled alerts escalate automatically.'],
      [4, 'Every step is time-stamped and attributed.'],
    ],
  },
  capabilities: {
    title: 'What You Can Do With AlarmHub.',
    items: [
      { stage: 'Monitors', title: 'See every open alert', text: 'A live grid pairs each open alert with its camera feed, updating as alerts arrive.', sample: ['Intrusion, rear entrance', 'Open'] },
      { stage: 'Monitors', title: 'Set when sites are watched', text: 'Monitoring schedules by day, with holiday exceptions and overrides for each zone.', sample: ['Public holiday', 'All day'] },
      { stage: 'Automates', art: 'funnel', title: 'Filter the noise', text: 'Rules, thresholds and suppression windows stop routine events becoming alerts.' },
      { stage: 'Automates', title: 'Share the load', text: 'Incoming alerts are spread across online operators by their current workload.', sample: ['New alert', 'To operator 3'] },
      { stage: 'Automates', title: 'Escalate on time', text: 'Workflows start escalation timers, notify the right people and raise tickets automatically.', sample: ['No action yet', 'To supervisor'] },
      { stage: 'Resolves', title: 'Follow the procedure', text: 'Each alert type carries its SOP, and photos, clips and voice notes stay with the alert.', sample: ['Sound the siren', 'Done'] },
      { stage: 'Resolves', title: 'Review before closing', text: 'A maker-checker queue lets supervisors approve, reject or reassign closed alerts.', sample: ['Rear entrance', 'Approved'] },
      { stage: 'Resolves', title: 'Report on performance', text: 'Alert volume, response times and operator performance, exported to PDF or CSV.', sample: ['Responses, July', 'PDF'] },
    ],
  },
  how: {
    title: 'How AlarmHub Works in MonitoringHub.',
    text: 'AlarmHub receives events from cameras, video analytics, alarm panels, access control and sensors at every site, and turns them into one prioritised queue.',
    steps: [
      ['Filter', 'Rules, thresholds, suppression windows and site schedules decide which events become alerts, and at what priority.'],
      ['Respond', 'Each alert arrives with its snapshot, clip and the standard operating procedure (SOP) to follow. Unhandled alerts escalate automatically.'],
      ['Prove', 'Every step is time-stamped and attributed, and supervisors review closed alerts before sign-off.'],
    ],
    roles: [
      ['Security Head', 'The real alerts first, handled the same way at every site.'],
      ['CFO / COO', 'Fewer false dispatches, and records ready for auditors and insurers.'],
      ['IT / Facilities', 'Events from the panels, cameras and analytics you already run.'],
    ],
  },
  companions: [
    ['WatchHub', 'To check an alert on live video.'],
    ['ControlHub', 'To sound a siren or arm a panel on supported devices.'],
    ['BroadcastHub', 'To alert site teams by email, SMS or WhatsApp.'],
  ],
  industries: ['banking-financial-services', 'energy-oil-utilities', 'transport-infrastructure', 'healthcare'],
  story: {
    title: 'How One NBFC Tamed Its Alerts With MonitoringHub.',
    text: 'A non-banking financial company (NBFC) with 3,500+ branches ran five separate security systems, and important alerts were missed. Now, with AlarmHub on MonitoringHub, events are filtered by rule, and every real alert is handled to procedure and escalated on time.',
    stats: [
      ['60 seconds', 'Alert response, down from 1 hour'],
      ['200,000 → 2,000', 'Daily events filtered to actionable alerts'],
      ['40%', 'Lower insurance premiums'],
      ['5 → 1', 'Security systems on one platform'],
    ],
  },
  compatibility: {
    title: 'Keep Your Panels. Keep Your Cameras.',
    text: 'AlarmHub draws on MonitoringHub’s 120+ integrations, so alerts come from the systems you already own.',
    items: [
      { title: 'Alarm panels', text: 'Intrusion and fire panels from Texecom, Securico, Smart I, Ajax and more.', brands: ['Texecom', 'Securico', 'Smart I', 'Ajax'] },
      { title: 'Access control', text: 'Door forced, door held open and access denied events, including Gallagher.', brands: ['Gallagher'] },
      { title: 'Video analytics', text: 'Events from Ambicam, Trueview, Boparis and Blue, with the camera’s snapshot and clip attached.', brands: ['Ambicam', 'Trueview', 'Boparis', 'Blue'] },
      { title: 'Sensors', text: 'Remote terminal units and site sensors.', brands: [] },
    ],
    cta: 'See Alarm Integrations',
  },
  why: {
    title: 'Built for Accountable Response.',
    text: 'Trusted by 70+ enterprise customers, including IndianOil, Vedanta, ITC and Dholera Smart City.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Every step on record', 'Each action is time-stamped and attributed, in audit logs that can’t be edited.'],
      ['Alerts by user', 'Operators only receive alerts for the cameras and zones they’re allowed to see.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show the controls that auditors and insurers expect: every alarm handled to procedure, escalated in time and reviewed.',
  },
  faqs: [
    ['How does AlarmHub cut false alarms?', 'Rules, thresholds, suppression windows and site schedules filter routine events, so operators see only what needs action.'],
    ['Do we need to replace our alarm panels?', 'No. AlarmHub takes events from the panels, cameras and access control you already have, from leading brands.'],
    ['Can a small team monitor hundreds of sites?', 'Yes. MonitoringHub shares alerts across online operators, and unhandled alerts escalate automatically.'],
    ['Can we make every site follow the same SOP?', 'Yes. Each alert type carries its own procedure, and supervisors review closed alerts.'],
    ['Can our monitoring partner use it?', 'Yes. Give your partner access to only the sites it covers, or run your own monitoring centre. Every action is logged.'],
    ['How long does it take to set up?', 'It depends on your site count and alert types. Rules and schedules are set once and applied across sites, which can be added in phases.'],
  ],
  closing: {
    title: 'Ready to Give Every Alert an Owner?',
    text: 'Tell us how many sites you monitor and how many alerts you handle. We’ll show you AlarmHub in MonitoringHub.',
  },
}
