import type { RolePage } from '.'

// Copy: docs/client-brief/content/IT_Facilities_Lead_Website_Copy_Draft.docx, unaltered except the `why` list (see `why` in ../industries/index.ts).
export const itFacilitiesLead: RolePage = {
  name: 'IT / Facilities Lead',
  description: 'Run every brand of device from one browser, with no hardware refresh and no vendor lock-in, with Intellve MonitoringHub.',
  hero: {
    title: 'Every Device Watched. Nothing Replaced.',
    text: 'Run every brand of device from one browser, with no hardware refresh and no vendor lock-in. IT and facility management teams do it with Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['120+ integrations', '600,000+ devices monitored', 'No rip-and-replace'],
  },
  challenges: {
    title: 'What Keeps Your Team Busy.',
    items: [
      { title: 'What’s offline right now?', text: 'Cameras and recorders fail quietly, and nobody knows until footage is needed.', answers: [0] },
      { title: 'Will it work with what we own?', text: 'Every site has different brands, models and firmware.', answers: [8] },
      { title: 'Who fixes it, and when?', text: 'Faults go into emails and calls, with no record of who acted.', answers: [4] },
      { title: 'Are warranties up to date?', text: 'Warranty dates and maintenance contracts sit in spreadsheets, if anywhere.', answers: [6] },
      { title: 'Is it secure?', text: 'Another platform means more logins, more access and more risk.', answers: [9] },
      { title: 'Why so many site visits?', text: 'Engineers travel to check devices that could be checked remotely.', answers: [2, 3] },
    ],
  },
  platform: [
    { title: 'Connect', text: 'Bring in existing devices by bulk import or network scan. No new hardware.', hubs: [], art: 'Connect' },
    { title: 'Secure access', text: 'Encrypted credentials and connections, one session per user and account lockout.', hubs: [], art: 'Secure' },
  ],
  outcomes: [
    { title: 'Every device', text: 'One health view, across brands and sites.' },
    { title: 'Every fault', text: 'Ticketed and tracked to closure.' },
    { title: 'Every site', text: 'Checked remotely, with fewer site visits.' },
  ],
  how: {
    title: 'How MonitoringHub Works for IT and Facilities.',
    text: 'MonitoringHub is browser-based and connects to cameras, recorders, panels and controllers through open standards and manufacturer toolkits. Each capability is a Hub, so you switch on only what you need.',
    steps: [
      ['Connect', 'Bring in existing devices by bulk import or network scan. No new hardware.'],
      ['Respond', 'Every device is checked continuously. A failure raises an alert, and with AssetHub a service ticket too.'],
      ['Prove', 'Uptime, availability and storage reports show where your estate stands.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      { title: 'See device health at a glance', text: 'Online and offline status for every camera, recorder, panel and controller.', hubs: ['PulseHub'] },
      { title: 'Catch storage problems early', text: 'Alerts when recorder storage nears its limit.', hubs: ['PulseHub'] },
      { title: 'Check a camera’s view remotely', text: 'Confirm a camera is live, in focus and pointing the right way.', hubs: ['WatchHub'] },
      { title: 'Control devices remotely', text: 'Trigger relays, arm or disarm panels and unlock doors on supported devices. Every command is logged.', hubs: ['ControlHub'] },
      { title: 'Raise tickets automatically', text: 'An offline device opens a service ticket, with no duplicate for the same fault.', hubs: ['PulseHub', 'AssetHub'] },
      { title: 'Back up footage your way', text: 'Continuous, event-based or scheduled backup, with the retention you set.', hubs: ['VaultHub'] },
      { title: 'Track warranties and contracts', text: 'Warranty dates, maintenance contracts and service history in one register.', hubs: ['AssetHub'] },
      { title: 'Report on uptime', text: 'Availability and downtime by site and device, ready to export.', hubs: ['InsightHub'] },
    ],
    start: 'Start with PulseHub for device health and VaultHub for footage backup, then add AssetHub for warranties and service history.',
  },
  story: {
    title: 'How Bisleri Monitors 16 Plants on MonitoringHub.',
    text: 'Bisleri’s plants ran different camera systems, so teams had no shared view. MonitoringHub, run as a service, brought 400 cameras into one dashboard, with every device’s health monitored continuously.',
    stats: [
      ['16', 'Plants on one platform'],
      ['400', 'Cameras from different systems'],
      ['Every device', 'Health monitored continuously'],
      ['1 dashboard', 'Run as a service across every plant'],
    ],
  },
  industries: {
    match: 'IT',
    slugs: ['manufacturing', 'data-centres', 'transport-infrastructure', 'healthcare', 'education'],
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations across cameras, recorders, alarm panels, access control and sensors.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand through ONVIF Profiles S, G and T or RTSP, including Hikvision, CP Plus, Dahua and Uniview, plus Luxriot video management software.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview', 'Luxriot'],
      },
      {
        title: 'Alarm panels',
        text: 'Intrusion and fire panels, with remote arm and disarm on supported intrusion panels. Texecom, Securico, Smart I, Ajax and more.',
        brands: ['Texecom', 'Securico', 'Smart I', 'Ajax'],
      },
      { title: 'Access control', text: 'Door events and remote control, including Gallagher.', brands: ['Gallagher'] },
      { title: 'Sensors and your own systems', text: 'Sensors through RAX remote terminal units, and a documented REST API.', brands: ['RAX'] },
    ],
    cta: 'See All Integrations',
  },
  why: {
    title: 'Secure by Design. Open by Default.',
    text: 'Trusted by 70+ enterprise customers, including Bisleri, ITC, Vedanta and IndianOil.',
    items: [
      ['Proven at scale', '20,000+ sites monitored by Intellve.'],
      ['Open by design', 'Open standards and manufacturer toolkits, with no vendor lock-in.'],
      ['Access by role', 'Restrict devices and sites by user, region or business unit.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Encrypted credentials and connections, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, on Windows or Linux.'],
    ],
    compliance: 'MonitoringHub helps IT teams show the controls that information security audits expect: access restricted, actions logged, devices accounted for. The same controls support the safeguards that the Digital Personal Data Protection (DPDP) Act asks for around footage that identifies people.',
  },
  faqs: [
    ['Do we need to replace our cameras and recorders?', 'No. MonitoringHub connects to the equipment you already have, from leading brands, through ONVIF or manufacturer toolkits.'],
    ['What if our model isn’t listed?', 'Ask us. New integrations are added on request, and many devices connect through open standards.'],
    ['Does it need special hardware?', 'No. It runs in a browser, with a small client component for video streaming.'],
    ['Can we connect our own systems?', 'Yes. A documented REST API connects your own tools to MonitoringHub’s data and events.'],
    ['What personal data does it store?', 'Alarm and event records, alert evidence such as snapshots and clips, user accounts and audit logs. Full recordings stay in your own VMS and recorders, unless you back them up with VaultHub.'],
    ['Can it run on an isolated network?', 'Yes. MonitoringHub can be deployed on-premises or in a private cloud, on Windows or Linux.'],
    ['How long does it take to bring our devices on board?', 'It depends on your device count and brands. Bulk import and network scan speed it up, and sites can be added in phases.'],
  ],
  closing: {
    title: 'Ready to See Every Device in One Place?',
    text: 'Tell us your sites and device brands. We’ll show you how MonitoringHub brings them together.',
  },
}
