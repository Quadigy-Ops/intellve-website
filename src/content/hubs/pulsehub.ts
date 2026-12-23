import type { HubPage } from '.'

// Copy: docs/client-brief/content/PulseHub_Website_Copy_Draft.docx.
export const pulseHub: HubPage = {
  name: 'PulseHub',
  description: 'PulseHub checks every camera, recorder, panel and controller around the clock, and raises a service ticket the moment one fails.',
  hero: {
    title: 'Find Failures Before They Become Blind Spots.',
    text: 'PulseHub checks every camera, recorder, panel and controller around the clock, and raises a service ticket the moment one fails. It’s part of Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['Every site, every device', 'Brief blips filtered out', 'Faults fixed, not forgotten'],
    schematic: 'A brief blip is ignored. A device that stays down longer than the time you set raises a ticket.',
  },
  challenges: [
    ['Is that camera even working?', 'A dead camera is found only when its footage is needed.'],
    ['Which recorder went offline last night?', 'Nobody can check hundreds of devices across sites every day.'],
    ['Is it down, or just a blip?', 'Brief disconnects flood the team with false alarms.'],
    ['Has anyone raised a ticket?', 'Failures are reported by phone or email, then forgotten.'],
    ['Which sites keep failing?', 'Without history, the same devices fail again and again.'],
    ['Why are we replacing, not repairing?', 'Faults found late mean equipment is replaced instead of serviced.'],
  ],
  compare: {
    scene: { from: ['camera', 'recorder', 'panel', 'door'], before: ['Found when needed', 'A check by hand', 'A forgotten email', 'A phone call'], after: ['A ticket,', 'raised', 'for you'] },
    answers: [
      [0, 'Every camera is checked around the clock.'],
      [1, 'Every recorder’s status, refreshed continuously.'],
      [2, 'An alert only when a device stays down longer than you set.'],
      [3, 'With AssetHub, an offline device opens its own ticket.'],
      [4, 'Uptime history shows which devices and sites need attention.'],
    ],
  },
  capabilities: {
    title: 'What You Can Do With PulseHub.',
    items: [
      { stage: 'Monitors', art: 'devices', title: 'See every device’s health', text: 'Online and offline counts for cameras, recorders, panels and access control, refreshed continuously.' },
      { stage: 'Monitors', title: 'Drill into any device', text: 'Uptime history, last-seen time, connection quality, firmware version and maintenance flags.', sample: ['Camera 12, last seen', '02:09'] },
      { stage: 'Monitors', title: 'Watch gateways and recorders', text: 'Connected devices, bandwidth use and error logs for every gateway and recorder.', sample: ['Recorder, site 14', '8 cameras'] },
      { stage: 'Automates', title: 'Ignore the blips', text: 'Alert only when a device stays down longer than the minutes you set.', sample: ['Camera 12, down 2 min', 'No alert'] },
      { stage: 'Automates', title: 'Raise tickets automatically', text: 'A device that goes offline opens a service ticket, with its details attached.', sample: ['Recorder, site 14', 'Ticket open'] },
      { stage: 'Automates', title: 'Predict faults', text: 'Health trends flag devices that are likely to fail, before they go down.', sample: ['Recorder, site 9', 'Check soon'] },
      { stage: 'Resolves', title: 'Spot trends', text: 'Online and offline history over a day, a week, a month or a custom range.', sample: ['North zone, 7 days', 'All online'] },
      { stage: 'Resolves', title: 'Report on uptime', text: 'Availability against your targets, downtime incidents and maintenance indicators, as PDF or CSV.', sample: ['Uptime, July', 'CSV'] },
    ],
  },
  how: {
    title: 'How PulseHub Works in MonitoringHub.',
    text: 'PulseHub checks every device MonitoringHub connects to, at every site, around the clock.',
    steps: [
      ['Watch', 'Cameras, recorders, gateways, panels and controllers report their status continuously.'],
      ['Flag', 'A device that stays offline longer than the time you set raises an alert and a service ticket.'],
      ['Fix', 'Uptime history and downtime reports show which devices and sites need attention.'],
    ],
    roles: [
      ['Security Head', 'No blind spots discovered after an incident.'],
      ['CFO / COO', 'Equipment serviced rather than replaced, and longer asset life.'],
      ['IT / Facilities', 'Every device’s health in one browser view, with tickets raised for you.'],
    ],
  },
  companions: [
    ['AssetHub', 'Tracks each ticket, warranty and repair.'],
    ['WatchHub', 'For camera quality checks.'],
    ['InsightHub', 'Puts uptime on the management dashboard.'],
  ],
  industries: ['education', 'transport-infrastructure', 'banking-financial-services', 'data-centres'],
  story: {
    title: 'How Lighthouse Learning Keeps 5,000+ Cameras Healthy.',
    text: 'Lighthouse Learning runs cameras across 20+ campuses. With MonitoringHub, device health and recording are checked centrally, instead of campus by campus.',
    stats: [
      ['5,000+', 'Cameras monitored'],
      ['20+', 'Campuses on one platform'],
      ['Recording verified', 'Centrally, not campus by campus'],
      ['1 view', 'Device health across every campus'],
    ],
  },
  compatibility: {
    title: 'Keep Your Devices. Watch Them in MonitoringHub.',
    text: 'PulseHub monitors health across MonitoringHub’s 120+ integrations, with no extra hardware.',
    items: [
      { title: 'Cameras and recorders', text: 'Any brand through ONVIF or RTSP, including Hikvision, CP Plus, Dahua and Uniview, plus Luxriot video management software.', brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview', 'Luxriot'] },
      { title: 'Alarm panels', text: 'Online and offline status from supported panels, including Ajax.', brands: ['Ajax'] },
      { title: 'Gateways and sensors', text: 'Site gateways, remote terminal units and connected sensors.', brands: [] },
    ],
    cta: 'See All Integrations',
  },
  why: {
    title: 'Uptime You Can Prove.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Access by role', 'Role-based access decides which sites and devices each user can see.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show auditors and insurers that cameras and alarms were working, and that faults were fixed.',
  },
  faqs: [
    ['What does PulseHub monitor?', 'The health of cameras, recorders, gateways, alarm panels, access control and sensors connected to MonitoringHub.'],
    ['Will brief disconnects flood us with alerts?', 'No. A device raises an alert only if it stays down longer than the time you set.'],
    ['Does PulseHub raise service tickets?', 'Yes. With AssetHub, a device that goes offline opens a service ticket automatically.'],
    ['Do we need extra hardware?', 'No. PulseHub monitors the devices you already have, through the same connections MonitoringHub uses.'],
    ['Can we use PulseHub on its own?', 'Yes. Each Hub is licensed separately. PulseHub pairs naturally with AssetHub.'],
    ['How long does it take to set up?', 'Health monitoring starts as soon as devices are connected, and sites can be added in phases.'],
  ],
  closing: {
    title: 'Ready to Know Every Device Is Working?',
    text: 'Tell us how many devices and sites you run. We’ll show you PulseHub in MonitoringHub.',
  },
}
