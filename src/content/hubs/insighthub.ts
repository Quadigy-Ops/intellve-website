import type { HubPage } from '.'

// Copy: docs/client-brief/content/InsightHub_Website_Copy_Draft.docx.
export const insightHub: HubPage = {
  name: 'InsightHub',
  description: 'Response times, uptime and compliance for every site, in dashboards and scheduled reports built from data already in Intellve MonitoringHub.',
  hero: {
    title: 'Every Site’s Performance in One View.',
    text: 'Leaders see response times, uptime and compliance for every site without having to ask. InsightHub builds those dashboards and scheduled reports from data already in Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['Organisation-to-site drill-down', 'Reports by scheduled email', 'Nothing compiled by hand'],
    schematic: 'Alerts, device health and backup status fill one dashboard, from the whole organisation down to a single site.',
  },
  challenges: [
    ['How are our sites really doing?', 'Each system reports on its own, in its own format.'],
    ['Why does every report take a week?', 'Someone compiles spreadsheets from every site and system by hand.'],
    ['Which region is falling behind?', 'Without drill-down, problems hide inside the averages.'],
    ['What are we getting for the money?', 'Guards, contracts and devices cost money, but nobody can show how they perform.'],
    ['Can we show the board and the auditors?', 'Evidence of response, uptime and retention is scattered across systems.'],
    ['Are our operators keeping up?', 'Response times and workloads are guesswork.'],
  ],
  compare: {
    scene: { from: ['panel', 'camera', 'recorder', 'branch'], before: ['Its own report', 'A spreadsheet', 'Another format', 'An average'], after: ['One', 'dashboard'] },
    answers: [
      [0, 'Alerts, device health and backup on one dashboard.'],
      [1, 'Reports go out by email on the schedule you set.'],
      [2, 'Drill down from the organisation to a single site.'],
      [4, 'Uptime, response and retention evidence is ready before the auditor asks.'],
      [5, 'Response times and workloads by operator.'],
    ],
  },
  capabilities: {
    title: 'What You Can Do With InsightHub.',
    items: [
      { stage: 'Monitors', art: 'dashboard', title: 'See it all on one dashboard', text: 'Alerts, device health, backup compliance and user activity, over the time range you pick.' },
      { stage: 'Monitors', title: 'Track response', text: 'Alert volume, response and resolution times, and operator performance.', sample: ['Rear entrance alert', 'Closed in 17 min'] },
      { stage: 'Monitors', title: 'Track uptime', text: 'Device availability and downtime, by site and by device.', sample: ['Camera 12, car park', 'Back online'] },
      { stage: 'Automates', title: 'Schedule reports', text: 'Standard or custom reports, emailed at the frequency you set.', sample: ['Site report', 'Every Monday'] },
      { stage: 'Automates', title: 'Combine every Hub', text: 'One executive report that draws on alerts, health and backup together.', sample: ['Alerts, health, backup', 'One report'] },
      { stage: 'Resolves', title: 'Drill down to any site', text: 'Move from the whole organisation to a customer or a single site, keeping the same time range.', sample: ['North zone, site 14', 'This week'] },
      { stage: 'Resolves', title: 'Track compliance', text: 'Backup and retention compliance against the targets you set.', sample: ['Retention, north zone', 'On target'] },
      { stage: 'Resolves', title: 'Shape each dashboard', text: 'Choose the charts and widgets each user sees.', sample: ['Supervisor view', '4 charts'] },
    ],
  },
  how: {
    title: 'How InsightHub Works in MonitoringHub.',
    text: 'InsightHub draws on the data the other MonitoringHub Hubs already record, so there’s nothing extra to collect.',
    steps: [
      ['Gather', 'Alerts, device health, backup status and user activity flow in from across MonitoringHub.'],
      ['See', 'Dashboards show the KPIs you choose, from the whole organisation down to a single site.'],
      ['Share', 'Reports go out on a schedule by email, as PDF or CSV.'],
    ],
    roles: [
      ['Security Head', 'Response times and missed alerts by site, region and operator.'],
      ['CFO / COO', 'Performance and compliance at a glance, without waiting for a report.'],
      ['IT / Facilities', 'Uptime and backup compliance for every device, ready to share.'],
    ],
  },
  companions: [
    ['AlarmHub', 'For response data.'],
    ['VaultHub', 'For backup compliance.'],
    ['PulseHub', 'For device uptime.'],
  ],
  industries: ['transport-infrastructure', 'banking-financial-services', 'hospitality-retail', 'smart-city-real-estate'],
  story: {
    title: 'Where InsightHub Helps.',
    photo: '/home/transport.webp',
    situations: [
      ['Monthly reviews', 'The same cross-Hub report reaches leadership on the same day each month.'],
      ['Audits and inspections', 'Uptime, response and retention evidence is ready before the auditor asks.'],
      ['Regional comparisons', 'Drill down to see which region, customer or site needs attention.'],
      ['Operations centres', 'Supervisors track response times and workloads by operator.'],
    ],
  },
  compatibility: {
    title: 'Built on Data MonitoringHub Already Has.',
    text: 'InsightHub reports on everything MonitoringHub connects to, across 120+ integrations.',
    items: [
      { title: 'Alerts', text: 'From cameras, video analytics, alarm panels, access control and sensors.', brands: [] },
      { title: 'Device health', text: 'Cameras, recorders, panels and controllers at every site.', brands: [] },
      { title: 'Video backup', text: 'Backup jobs and retention targets from VaultHub.', brands: [] },
      { title: 'Exports', text: 'PDF and CSV, on demand or by scheduled email.', brands: [] },
    ],
    cta: 'See All Integrations',
  },
  why: {
    title: 'Numbers You Can Stand Behind.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Data by role', 'Role-based access decides which dashboards and data each user can see.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show auditors, regulators and insurers how every site performed, with reports drawn from the system itself rather than compiled by hand.',
  },
  faqs: [
    ['What does InsightHub report on?', 'Alert volume and response times, device uptime, backup and retention compliance, and user activity, for every site.'],
    ['Can reports be scheduled?', 'Yes. Standard and custom reports are emailed as PDF or CSV at the frequency you set.'],
    ['Can we see the whole organisation and a single site?', 'Yes. Dashboards drill down from the organisation to a customer or a single site.'],
    ['Do we need a separate reporting tool?', 'Not for day-to-day reporting. Dashboards and reports are built into MonitoringHub, and data can be exported as CSV for other tools.'],
    ['Can we use InsightHub on its own?', 'InsightHub reports on what the other Hubs record, so it works best alongside AlarmHub, VaultHub or PulseHub. Each Hub is licensed separately.'],
    ['How long does it take to set up?', 'Dashboards fill as sites come on board. Report templates are set up once and reused.'],
  ],
  closing: {
    title: 'Ready to See Every Site at a Glance?',
    text: 'Tell us what your leadership needs to see. We’ll show you InsightHub in MonitoringHub.',
  },
}
