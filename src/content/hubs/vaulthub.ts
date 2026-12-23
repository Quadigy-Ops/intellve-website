import type { HubPage } from '.'

// Copy: docs/client-brief/content/VaultHub_Website_Copy_Draft.docx.
export const vaultHub: HubPage = {
  name: 'VaultHub',
  description: 'VaultHub copies footage off the recorder to storage you control, so a failed, damaged or stolen recorder no longer takes the evidence with it.',
  hero: {
    title: 'Footage That Survives the Recorder.',
    text: 'A failed, damaged or stolen recorder no longer takes the evidence with it. VaultHub copies footage off the recorder to storage you control, as part of Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['Footage kept off the recorder', 'Retention you set', 'Every backup job in one view'],
    schematic: 'Footage is copied to your storage as it is recorded. When the recorder is lost, the copy is still there.',
  },
  challenges: [
    ['Where’s the footage?', 'A stolen or damaged recorder takes the evidence with it.'],
    ['How long are we keeping it?', 'Each site’s recorder keeps footage for a different number of days.'],
    ['Did last night’s backup run?', 'Nobody knows a backup failed until the footage is needed.'],
    ['Can we prove retention to auditors?', 'Showing that footage was kept means checking site by site.'],
    ['Why keep everything, everywhere?', 'Storage fills with footage nobody needs, while critical cameras run short.'],
    ['What does a lost recording cost?', 'A missing clip can sink an insurance claim or an investigation.'],
  ],
  compare: {
    scene: { from: ['recorder', 'recorder', 'camera', 'camera'], before: ['Gone with the recorder', 'Kept a different time', 'A backup nobody checked', 'A missing clip'], after: ['Storage', 'you', 'control'] },
    answers: [
      [0, 'Footage already backed up stays safe on your storage.'],
      [1, 'Retention is set by site, zone or camera, in one place.'],
      [2, 'Failed jobs stand out, so they’re fixed before the footage is needed.'],
      [3, 'Retention compliance is reported for every plan.'],
      [4, 'Critical cameras keep footage longest.'],
    ],
  },
  capabilities: {
    title: 'What You Can Do With VaultHub.',
    items: [
      { stage: 'Monitors', title: 'Watch backups run', text: 'Progress, last successful backup and storage use for every job.', sample: ['Backup, north zone', 'Running'] },
      { stage: 'Monitors', title: 'Spot failed jobs', text: 'Failed backups stand out, so they’re fixed before the footage is needed.', sample: ['Backup, camera 12', 'Failed'] },
      { stage: 'Automates', art: 'backup', title: 'Choose how footage is copied', text: 'Continuous, scheduled or event-based backup, set for each plan.' },
      { stage: 'Automates', title: 'Set retention your way', text: 'Retention by site, zone or camera, with overrides for individual cameras.', sample: ['Strong-room cameras', '90 days'] },
      { stage: 'Automates', title: 'Plan your storage', text: 'Choose the destination and compression for each plan, so critical cameras keep footage longest.', sample: ['Critical cameras', 'Kept longest'] },
      { stage: 'Automates', title: 'Keep alert clips', text: 'Clips from before and after an alert, kept for the period you set.', sample: ['Loading bay 2, alert clip', 'Saved'] },
      { stage: 'Resolves', title: 'Play back from the backup', text: 'Review backed-up footage for one camera, or four in sync.', sample: ['Loading bay 2, 4 views', 'In sync'] },
      { stage: 'Resolves', title: 'Report on compliance', text: 'Completions, failures, storage use and retention targets in one report.', sample: ['Retention, July', 'On target'] },
    ],
  },
  how: {
    title: 'How VaultHub Works in MonitoringHub.',
    text: 'VaultHub copies footage from the cameras MonitoringHub already connects to, onto backup storage in your own deployment.',
    steps: [
      ['Plan', 'Create backup plans with their frequency, retention, compression and destination, and assign cameras to each.'],
      ['Back up', 'Footage is copied continuously, on a schedule or when an event occurs.'],
      ['Prove', 'Status, failures, storage use and retention compliance are reported for every plan.'],
    ],
    roles: [
      ['Security Head', 'The evidence is there, even when the recorder isn’t.'],
      ['CFO / COO', 'Claims and investigations backed by footage, and storage spent where it matters.'],
      ['IT / Facilities', 'One place to set retention and check every backup job.'],
    ],
  },
  companions: [
    ['WatchHub', 'To view live and recorded video.'],
    ['AlarmHub', 'Keeps the clip with every alert.'],
    ['InsightHub', 'Puts backup compliance on the management dashboard.'],
  ],
  industries: ['hospitality-retail', 'banking-financial-services', 'energy-oil-utilities', 'data-centres'],
  story: {
    title: 'Where VaultHub Helps.',
    photo: '/home/data-hall.webp',
    situations: [
      ['Bank branches', 'If a recorder is taken in a break-in, the footage is already off site.'],
      ['Plants and refineries', 'Footage from critical areas is kept longer for safety investigations.'],
      ['Stores and hotels', 'Clips are ready when a customer dispute or an insurance claim comes in.'],
      ['Regulated sites', 'Retention is set centrally and reported, rather than checked site by site.'],
    ],
  },
  compatibility: {
    title: 'Your Cameras, Your Storage, in MonitoringHub.',
    text: 'VaultHub backs up footage from cameras across MonitoringHub’s 120+ integrations, to storage you control.',
    items: [
      { title: 'Cameras and recorders', text: 'Any brand through ONVIF or RTSP, including Hikvision, CP Plus, Dahua and Uniview.', brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview'] },
      { title: 'Backup storage', text: 'A backup server in your own data centre or private cloud, connected once.', brands: [] },
      { title: 'Where it runs', text: 'Wherever MonitoringHub is deployed, on-premises, in a private cloud or as a hybrid.', brands: [] },
    ],
    cta: 'Check Compatibility',
  },
  why: {
    title: 'Evidence You Can Rely On.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Footage by user', 'Device access groups decide which cameras’ footage each user can see.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Storage you control', 'Backups stay in your own deployment, on-premises or in your private cloud.'],
    ],
    compliance: 'MonitoringHub helps you show auditors and insurers that footage was kept for as long as your policy requires.',
  },
  faqs: [
    ['What happens if a recorder is stolen?', 'Footage that VaultHub has already backed up stays safe on your backup storage, so the evidence survives.'],
    ['Where is backed-up footage stored?', 'On backup storage in your own deployment, on-premises or in your private cloud.'],
    ['Can different cameras keep footage for different periods?', 'Yes. Retention is set by site, zone or camera, with overrides for individual cameras.'],
    ['Does backup run all the time?', 'You choose for each plan: continuous, scheduled or triggered by an event.'],
    ['How do we know backups are working?', 'Every job shows its progress and last successful backup, failures stand out, and reports cover retention compliance.'],
    ['Can we use VaultHub on its own?', 'Yes. Each Hub is licensed separately. VaultHub pairs naturally with WatchHub and AlarmHub.'],
  ],
  closing: {
    title: 'Ready to Keep Every Recording Safe?',
    text: 'Tell us your camera count and how long you need to keep footage. We’ll show you VaultHub in MonitoringHub.',
  },
}
