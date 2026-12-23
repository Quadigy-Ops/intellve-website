import type { RolePage } from '.'

// Copy: docs/client-brief/content/Security_Head_Website_Copy_Draft.docx, unaltered except the `why` list (see `why` in ../industries/index.ts).
export const securityHead: RolePage = {
  name: 'Security Head',
  description: 'One view of every site, the real alerts first and a record of every response, on the equipment already installed, with Intellve MonitoringHub.',
  hero: {
    title: 'Every Alert Answered. Every Response Proven.',
    text: 'Intellve MonitoringHub is a Unified Operational Intelligence platform that gives security heads one view of every site, the real alerts first and a record of every response, on the equipment already installed.',
    proof: ['1 hour → 60 seconds alert response', '20,000+ sites monitored', 'Every action on record'],
  },
  challenges: {
    title: 'Questions You Ask Every Day.',
    items: [
      { title: 'Which alert is real?', text: 'Hundreds of routine events hide the intrusion that matters.', answers: [2] },
      { title: 'Did anyone respond?', text: 'You find out the next morning, if at all.', answers: [6, 7] },
      { title: 'Is every site following the procedure?', text: 'Each site and each shift handles alarms its own way.', answers: [1] },
      { title: 'Is that camera even recording?', text: 'A dead camera is found only when the footage is needed.', answers: [4] },
      { title: 'Can I show what happened?', text: 'Investigators and auditors want footage and response records, fast.', answers: [5] },
      { title: 'More sites, same team?', text: 'Every new site adds guards, consoles and night shifts.', answers: [0, 3] },
    ],
  },
  platform: [],
  outcomes: [
    { title: 'Every site', text: 'One screen instead of separate apps for cameras, alarms and doors, whatever the brand.', sample: ['Rear entrance, camera and door', 'One screen'] },
    { title: 'Every alert', text: 'Verified with video and handled by the same SOP everywhere.', sample: ['Door forced, rear entrance', 'Verified'] },
    { title: 'Every response', text: 'On record, ready for investigators and auditors.', sample: ['02:14:52, site guard reached', 'Operator'] },
  ],
  how: {
    title: 'How MonitoringHub Works for Security Heads.',
    text: 'MonitoringHub brings the cameras, recorders, alarm panels and access control at every site into one browser-based console, organised by region, site and device. Each capability is a Hub, so you switch on only what you need.',
    steps: [
      ['Connect', 'Link every site’s existing equipment. No new hardware.'],
      ['Respond', 'Each alert arrives ranked by severity, with live video and the standard operating procedure (SOP) to follow. Unhandled alerts escalate automatically.'],
      ['Prove', 'Every action is logged, and supervisors can review closed alerts.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      { title: 'Watch any site, live', text: 'Mosaics of up to 7×7 cameras, on screen or on a video wall.', hubs: ['WatchHub'] },
      { title: 'Handle every alarm by SOP', text: 'Intrusion, panic, fire and tamper alarms, each with its steps and escalation path.', hubs: ['AlarmHub'] },
      { title: 'Verify before you dispatch', text: 'Check live and recorded video, and talk through the camera on supported devices.', hubs: ['WatchHub', 'ControlHub'] },
      { title: 'Act remotely', text: 'Sound sirens, arm or disarm panels and unlock doors on supported devices. Every command is logged.', hubs: ['ControlHub'] },
      { title: 'Know what’s offline', text: 'An offline camera or recorder is flagged, and a service ticket raised automatically.', hubs: ['PulseHub', 'AssetHub'] },
      { title: 'Keep the evidence safe', text: 'Footage is backed up away from the site, so it survives a stolen recorder.', hubs: ['VaultHub'] },
      { title: 'Alert the right people', text: 'Site teams and responders notified by email, SMS or WhatsApp.', hubs: ['BroadcastHub'] },
      { title: 'Track your team’s performance', text: 'Response times, missed alerts and uptime, from region down to site.', hubs: ['InsightHub'] },
    ],
    start: 'Start with WatchHub for live video and AlarmHub for alarm handling, then add Hubs as your estate grows.',
  },
  story: {
    title: 'How One NBFC Took Control of Its Alerts With MonitoringHub.',
    text: 'A non-banking financial company (NBFC) ran five separate security systems across its branches, and alerts were missed. MonitoringHub brought them onto one platform, with every alert verified and escalated by rule.',
    stats: [
      ['60 seconds', 'Alert response, down from 1 hour'],
      ['200,000 → 2,000', 'Daily events filtered to actionable alerts'],
      ['3,500+', 'Branches on one platform'],
      ['5 → 1', 'Security systems brought together'],
    ],
  },
  industries: {
    match: 'Security',
    slugs: ['banking-financial-services', 'transport-infrastructure', 'energy-oil-utilities', 'smart-city-real-estate', 'data-centres'],
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so every site keeps the equipment already installed.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand, including Hikvision, CP Plus, Dahua and Uniview, plus Luxriot video management software.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview', 'Luxriot'],
      },
      {
        title: 'Alarm panels',
        text: 'Intrusion and fire panels, with remote arm and disarm on supported intrusion panels. Texecom, Securico, Smart I, Ajax and more.',
        brands: ['Texecom', 'Securico', 'Smart I', 'Ajax'],
      },
      { title: 'Access control', text: 'Door events and remote control, including Gallagher.', brands: ['Gallagher'] },
    ],
    cta: 'See Camera Integrations',
  },
  why: {
    title: 'Built for Your Security Operations Centre.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Data kept separate', 'Restrict cameras and sites by user, region or business unit.'],
      ['Every action on record', 'Audit logs that can’t be edited, plus supervisor review of closed alerts.'],
      ['Secure access', 'Encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid.'],
    ],
    compliance: 'MonitoringHub helps security teams show the controls that audits expect: cameras recording, alarms handled, footage kept.',
  },
  faqs: [
    ['Do we need to replace our cameras and alarm panels?', 'No. MonitoringHub connects to the equipment you already have, from leading brands.'],
    ['Can a small team monitor hundreds of sites?', 'Yes. Alerts are shared across operators and escalate automatically if they aren’t handled in time.'],
    ['How does it cut false alarms?', 'Rules and site schedules filter routine events, so operators see only what needs action.'],
    ['How do we make every site follow the same SOP?', 'Each alert type carries its own steps, and an alert can’t be closed until the mandatory steps are done.'],
    ['Can our monitoring partner use it?', 'Yes. Give your partner a secure view of only the sites it covers, or run your own security operations centre. Every action is logged.'],
    ['How long does it take to bring our sites on board?', 'It depends on your site count and the equipment installed. Because MonitoringHub works with existing devices, sites can be added in phases, starting with a pilot.'],
  ],
  closing: {
    title: 'Ready to Answer Every Alert, at Every Site?',
    text: 'Tell us how many sites you oversee. We’ll show you how MonitoringHub brings them together.',
  },
}
