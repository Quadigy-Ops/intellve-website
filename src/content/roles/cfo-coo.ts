import type { RolePage } from '.'

// Copy: docs/client-brief/content/CFO_COO_Website_Copy_Draft.docx, unaltered except the `why` list (see `why` in ../industries/index.ts).
export const cfoCoo: RolePage = {
  name: 'CFO / COO',
  description: 'Cover more sites with a leaner team, spend less on risk and get audit-ready reports, without replacing installed equipment, with Intellve MonitoringHub.',
  hero: {
    title: 'Lower Cost of Risk. Proof on Demand.',
    text: 'Cover more sites with a leaner team, spend less on risk and get audit-ready reports, without replacing installed equipment. Finance and operations leaders get there with Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['40% lower insurance premiums', '~₹100 crore cost saving', 'No rip-and-replace'],
  },
  challenges: {
    title: 'Questions You Ask Every Quarter.',
    items: [
      { title: 'Why does monitoring cost more every year?', text: 'Guards, site visits and local control rooms grow with every site.', answers: [0, 3] },
      { title: 'What are we really paying for?', text: 'Separate systems and contracts at every site, with no single view of value.', answers: [7] },
      { title: 'Can we prove compliance?', text: 'Auditors, regulators and insurers want records, not paper registers.', answers: [2, 5] },
      { title: 'What does one missed incident cost?', text: 'A missed alarm means losses, claims and higher premiums.', answers: [1] },
      { title: 'Do we have to replace what we own?', text: 'New platforms often mean new cameras, panels and recorders.', answers: [8] },
      { title: 'Is our equipment earning its keep?', text: 'Devices fail unnoticed, warranties lapse and repairs become replacements.', answers: [4, 6] },
    ],
  },
  platform: [{ title: 'Connect', text: 'Link the equipment you already own. No new hardware.', hubs: [], art: 'Connect' }],
  outcomes: [
    { title: 'Cost', text: 'Smaller teams, fewer site visits and longer equipment life.', sample: ['Recorder, 6 years old', 'Repaired'] },
    { title: 'Risk', text: 'Alerts handled in time and footage kept.', sample: ['Intrusion, rear entrance', 'Closed to SOP'] },
    { title: 'Compliance', text: 'Audit trails and reports, without manual registers.', sample: ['Audit trail, July', 'PDF'] },
  ],
  how: {
    title: 'How MonitoringHub Works for CFOs and COOs.',
    text: 'MonitoringHub brings every site’s cameras, alarm panels and access control into one browser-based platform, so one central team can do the work of many local ones. Each capability is a Hub, so you switch on only what you need.',
    steps: [
      ['Connect', 'Link the equipment you already own. No new hardware.'],
      ['Respond', 'Routine events are filtered out, and each real alert is handled by its standard operating procedure (SOP). Unhandled alerts escalate automatically.'],
      ['Prove', 'Every action is logged, with compliance and uptime reports ready when you need them.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      { title: 'Run many sites from one centre', text: 'One central team covers every site, instead of a guard or console at each.', hubs: ['WatchHub'] },
      { title: 'Cut false alarms', text: 'Rules and schedules filter routine events, so paid time goes on real alerts.', hubs: ['AlarmHub'] },
      { title: 'Settle disputes with footage', text: 'Find and export the clip from any camera, with the response record beside it.', hubs: ['WatchHub'] },
      { title: 'Handle remotely, not by visit', text: 'Arm or disarm panels, unlock doors and sound sirens on supported devices. Every command is logged.', hubs: ['ControlHub'] },
      { title: 'Make equipment last', text: 'Failures flagged early, so devices are repaired rather than replaced.', hubs: ['PulseHub', 'AssetHub'] },
      { title: 'Keep the evidence', text: 'Footage backed up away from the site, ready for claims and investigations.', hubs: ['VaultHub'] },
      { title: 'Track warranties and service', text: 'Warranty dates, maintenance contracts and service history in one register.', hubs: ['AssetHub'] },
      { title: 'See cost and performance', text: 'Uptime, response times and compliance, from region down to site.', hubs: ['InsightHub'] },
    ],
    start: 'Add AssetHub to make equipment last, VaultHub to keep evidence safe and InsightHub for management reports.',
  },
  story: {
    title: 'How One NBFC Cut Costs With MonitoringHub.',
    text: 'A non-banking financial company (NBFC) ran five separate security systems across 3,500+ branches, with alerts missed and response taking up to an hour. MonitoringHub brought them onto one platform.',
    stats: [
      ['40%', 'Lower insurance premiums'],
      ['~₹100 crore', 'Cost saving'],
      ['60 seconds', 'Alert response, down from 1 hour'],
      ['5 → 1', 'Security systems on one platform'],
    ],
  },
  industries: {
    match: 'CFO',
    slugs: ['banking-financial-services', 'manufacturing', 'warehousing-logistics', 'hospitality-retail', 'education'],
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so the equipment you’ve paid for stays in service.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand, including Hikvision, CP Plus, Dahua and Uniview.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview'],
      },
      {
        title: 'Alarm panels',
        text: 'Intrusion and fire panels, with remote arm and disarm on supported intrusion panels. Texecom, Securico, Smart I, Ajax and more.',
        brands: ['Texecom', 'Securico', 'Smart I', 'Ajax'],
      },
      { title: 'Access control', text: 'Door events and remote control, including Gallagher.', brands: ['Gallagher'] },
    ],
    cta: 'Check Compatibility',
  },
  why: {
    title: 'A Platform You Can Justify.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards, manufacturer toolkits and a documented REST API, with no vendor lock-in.'],
      ['Start small, grow', 'License one Hub, a bundle or the full platform, and add sites as you go.'],
      ['Every action on record', 'Audit logs that can’t be edited, for auditors and insurers.'],
      ['Secure access', 'Encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid.'],
    ],
    compliance: 'MonitoringHub gives you the audit trail that auditors, regulators and insurers expect: cameras recording, alarms handled, footage kept.',
  },
  faqs: [
    ['Do we need to replace our existing equipment?', 'No. MonitoringHub connects to the cameras, recorders and panels you already own, from leading brands.'],
    ['Where do the savings come from?', 'Fewer guards, site visits and local control rooms, fewer missed incidents, and equipment that lasts longer.'],
    ['Can we start small?', 'Yes. Start with one Hub or a pilot group of sites, and add more as the results come in.'],
    ['How does it help with insurance?', 'Insurers look for alarms handled in time and footage kept, and MonitoringHub records both.'],
    ['Can management see the reports directly?', 'Yes. InsightHub gives dashboards and reports on uptime, response times and compliance.'],
    ['How long does it take to see results?', 'Savings start as sites come on board. There’s no new hardware to buy, and sites can be added in phases, starting with a pilot.'],
  ],
  closing: {
    title: 'Ready to Lower the Cost of Monitoring?',
    text: 'Tell us how many sites you run. We’ll show you where MonitoringHub saves time and money.',
  },
}
