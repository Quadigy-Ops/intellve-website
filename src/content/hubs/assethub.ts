import type { HubPage } from '.'

// Copy: docs/client-brief/content/AssetHub_Website_Copy_Draft.docx.
export const assetHub: HubPage = {
  name: 'AssetHub',
  description: 'Know what you own, what’s under warranty and what needs fixing, for every device at every site, with AssetHub in Intellve MonitoringHub.',
  hero: {
    title: 'Every Asset Tracked. Every Repair on Record.',
    text: 'Know what you own, what’s under warranty and what needs fixing, for every device at every site. AssetHub keeps that register and its service tickets in Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['One register for every site', 'Tickets tracked to closure', 'Warranty expiries flagged early'],
    schematic: 'Every device joins one register with its warranty. A fault becomes a ticket that is assigned, then closed on record.',
  },
  challenges: [
    ['What do we actually own?', 'Device lists live in spreadsheets that are already out of date.'],
    ['Is that camera still under warranty?', 'Warranties lapse unnoticed, and repairs get paid for that shouldn’t be.'],
    ['Who’s fixing it, and when?', 'Faults are reported by phone, with no owner and no deadline.'],
    ['Is the vendor keeping to the contract?', 'Without ticket history, maintenance contracts are hard to hold to account.'],
    ['Which devices keep breaking?', 'Without service history, the same problems keep coming back.'],
    ['What is maintenance really costing us?', 'Repair costs are scattered across invoices and sites.'],
  ],
  compare: {
    scene: { from: ['camera', 'recorder', 'api', 'panel'], before: ['An old spreadsheet', 'A lapsed warranty', 'A phone report', 'A pile of invoices'], after: ['One', 'register'] },
    answers: [
      [0, 'One register for every site, searchable by site and type.'],
      [1, 'Expiries are flagged in the window you choose.'],
      [2, 'Each ticket has a priority and a technician, and is tracked to closure.'],
      [3, 'Ticket history shows whether the contract is being honoured.'],
      [5, 'Maintenance cost trends in one report.'],
    ],
  },
  capabilities: {
    title: 'What You Can Do With AssetHub.',
    items: [
      { stage: 'Monitors', title: 'Keep one asset register', text: 'Cameras, recorders and gateways with serial number, warranty and location, searchable by site and type.', sample: ['Recorder, site 14', 'In warranty'] },
      { stage: 'Monitors', title: 'Watch warranties', text: 'Reports flag warranties expiring in the window you choose, such as the next 90 days.', sample: ['Camera 12, warranty', '60 days left'] },
      { stage: 'Monitors', title: 'Track maintenance cost', text: 'Asset age, open tickets and maintenance cost trends in one report.', sample: ['Recorder, 6 years old', '2 repairs'] },
      { stage: 'Automates', title: 'Import in bulk', text: 'Load your existing asset list from a CSV template, with errors flagged before anything is saved.', sample: ['Row 18', 'Site missing'] },
      { stage: 'Automates', art: 'missing', title: 'Open tickets automatically', text: 'With PulseHub, a device that goes offline opens its own service ticket.' },
      { stage: 'Resolves', title: 'Raise a ticket from anywhere', text: 'One action from any screen, including straight from a camera quality check.', sample: ['Camera 12, blurred', 'Ticket raised'] },
      { stage: 'Resolves', title: 'Assign the right engineer', text: 'Set the priority, assign a technician and track each ticket to closure.', sample: ['Camera 12', 'Assigned'] },
      { stage: 'Resolves', title: 'Close with a reason', text: 'A ticket can’t be closed without a resolution note, so the history stays complete.', sample: ['Lens cleaned', 'Closed'] },
    ],
  },
  how: {
    title: 'How AssetHub Works in MonitoringHub.',
    text: 'AssetHub sits alongside the devices MonitoringHub already monitors, so each asset’s record and its live status stay together.',
    steps: [
      ['Register', 'Record each camera, recorder and gateway with its serial number, installation date, warranty and location.'],
      ['Repair', 'Raise a ticket from any screen, or let an offline device raise one, then assign it and close it with a resolution note.'],
      ['Plan', 'Reports show asset age, upcoming warranty expiries, open tickets and maintenance cost trends.'],
    ],
    roles: [
      ['Security Head', 'Broken devices fixed sooner, so coverage gaps close faster.'],
      ['CFO / COO', 'No paying for repairs under warranty, and longer asset life.'],
      ['IT / Facilities', 'One register and one ticket queue for every site.'],
    ],
  },
  companions: [
    ['PulseHub', 'An offline device opens a ticket automatically.'],
    ['WatchHub', 'A failed camera quality check can raise a ticket.'],
  ],
  industries: ['manufacturing', 'smart-city-real-estate', 'healthcare', 'banking-financial-services'],
  story: {
    title: 'Where AssetHub Helps.',
    photo: '/home/logistics.webp',
    situations: [
      ['Branch networks', 'Thousands of devices in one register, with warranty expiries flagged before they lapse.'],
      ['Plants and campuses', 'Ticket history shows whether maintenance contracts are being honoured.'],
      ['Store chains', 'Field engineers are assigned by ticket, with every repair recorded.'],
      ['Finance teams', 'Maintenance costs and asset age are visible before budgets are set.'],
    ],
  },
  compatibility: {
    title: 'Your Devices, Registered in MonitoringHub.',
    text: 'AssetHub covers the cameras, recorders and gateways connected through MonitoringHub’s 120+ integrations.',
    items: [
      { title: 'Devices', text: 'Cameras, recorders and gateways from any brand, at every site.', brands: [] },
      { title: 'Bringing data in', text: 'Bulk import from a downloadable CSV template.', brands: [] },
      { title: 'Taking data out', text: 'Reports as PDF or CSV.', brands: [] },
    ],
    cta: 'See All Integrations',
  },
  why: {
    title: 'Maintenance You Can Account For.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Access by role', 'Role-based access decides who can view assets, raise tickets or close them.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show auditors and insurers that every device is registered, maintained and repaired on record.',
  },
  faqs: [
    ['What does AssetHub track?', 'Each camera, recorder and gateway, with its serial number, installation date, warranty, location and full service history.'],
    ['Can we import our existing asset list?', 'Yes. Use the CSV template to load assets in bulk, with errors shown before anything is saved.'],
    ['Can tickets be raised automatically?', 'Yes. With PulseHub in MonitoringHub, a device that goes offline opens a service ticket on its own.'],
    ['Does AssetHub track maintenance contracts?', 'Yes. AssetHub tracks the warranty and annual maintenance contract (AMC) for each asset, and reports flag what’s due to expire.'],
    ['Can we use AssetHub on its own?', 'Yes. Each Hub is licensed separately. AssetHub pairs naturally with PulseHub.'],
    ['How long does it take to set up?', 'As long as it takes to import your asset list. Tickets can be raised from day one.'],
  ],
  closing: {
    title: 'Ready to Know What You Own?',
    text: 'Tell us how many devices and sites you manage. We’ll show you AssetHub in MonitoringHub.',
  },
}
