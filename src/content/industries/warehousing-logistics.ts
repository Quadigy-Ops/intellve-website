import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Warehousing_Logistics_Website_Copy_Draft.docx, unaltered except the `why` list (see `why` in index.ts).
export const warehousing: IndustryPage = {
  name: 'Warehousing & Logistics',
  description: 'Know what’s moving through every warehouse, from loading bay to dispatch, and act the moment something goes wrong after hours.',
  hero: {
    title: 'Every Dock, Aisle and Gate. One Screen.',
    text: 'Know what’s moving through every warehouse, from loading bay to dispatch, and act the moment something goes wrong after hours. Intellve MonitoringHub, the Unified Operational Intelligence platform, brings the cameras, alarms and access control at every site into one view.',
    proof: ['Any CCTV brand', 'Video evidence for disputes', 'Fire and intrusion alerts in one queue'],
    image: '/industries/logistics.webp',
    detail: { src: '/home/logistics.webp', position: 'object-[50%_70%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'Where did that parcel go?',
        text: 'Tracing a disputed package means hours of footage from several cameras.',
        answers: [2],
      },
      {
        title: 'Was the truck loaded right?',
        text: 'Loading and unloading happen with no one checking on video.',
        answers: [1],
      },
      {
        title: 'Who’s in the high-value zone?',
        text: 'Access control and cameras run separately, so entries aren’t checked on video.',
        answers: [4],
      },
      {
        title: 'Who’s inside after hours?',
        text: 'An intrusion at a closed warehouse is found the next morning.',
        answers: [3, 6],
      },
      {
        title: 'Is anyone handling that fire alarm?',
        text: 'Fire alarms sound on site, but nobody centrally sees them in time.',
        answers: [5],
      },
      {
        title: 'What is pilferage costing us?',
        text: 'Theft goes unnoticed until the stock count.',
        answers: [0, 7],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Warehousing & Logistics.',
    text: 'MonitoringHub connects the cameras, alarms and access control your warehouses already have, and lets one central team run them.',
    steps: [
      ['Connect', 'Bring every warehouse’s cameras, recorders, alarm panels and door controllers onto one platform, whatever the brand.'],
      ['Respond', 'Intrusion, fire and restricted-zone alerts reach the central team with live video and the procedure to follow.'],
      ['Prove', 'Footage, alerts and responses are kept as evidence for disputes, claims and audits.'],
    ],
    roles: [
      ['Security Head', 'Every site watched by one team, with the real alerts first.'],
      ['CFO / COO', 'Faster answers on missing stock, and evidence that settles disputes and claims.'],
      ['IT / Facilities', 'Existing cameras and panels connected, with every device’s health in one view.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Watch every warehouse',
        text: 'Live view of docks, aisles and gates across all sites, on one screen.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Check loading and unloading',
        text: 'Watch trucks at the dock live, or replay the loading afterwards.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Trace a disputed parcel',
        text: 'Replay up to four cameras in sync and export the clip as evidence.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Catch after-hours intrusion',
        text: 'Intrusion alarms and video analytics raise alerts with the camera view attached.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Check restricted-zone entry',
        text: 'Door events from access control arrive with the camera view, so every entry can be checked.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Respond to fire alarms',
        text: 'Fire alarm events reach the central team at once, with a procedure to follow.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Keep the evidence safe',
        text: 'Footage is backed up off the recorder, so it survives a break-in.',
        hubs: ['VaultHub'],
      },
      {
        title: 'Report across sites',
        text: 'Alerts, response times and uptime for every warehouse, in scheduled reports.',
        hubs: ['InsightHub'],
      },
    ],
    start: 'Start with WatchHub, AlarmHub and VaultHub, then add BroadcastHub, InsightHub or PulseHub as you grow.',
  },
  estates: {
    ids: ['branches'],
    captions: {
      branches: ['Docks', 'Gates', 'Aisles', 'High-value zones', 'Intrusion alarm'],
    },
  },
  story: {
    title: 'Where MonitoringHub Helps in Logistics.',
    text: [],
    situations: [
      ['Distribution centres', 'One team watches docks and gates across every site.'],
      ['High-value storage', 'Every entry to a restricted zone is checked on video.'],
      ['Third-party logistics', 'Footage settles customer disputes over missing or damaged goods.'],
      ['E-commerce fulfilment', 'Parcels are traced on video from receiving to dispatch.'],
    ],
    note: 'Intellve monitors 20,000+ sites across banking, manufacturing, energy, transport and education.',
    cta: {
      label: 'Talk to Our Experts',
      href: '/contact',
    },
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so every warehouse keeps the equipment it already has.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand through ONVIF, the open video standard, including Hikvision, CP Plus, Dahua and Uniview.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview'],
      },
      {
        title: 'Alarm panels',
        text: 'Intrusion and fire panels from Texecom, Securico, Smart I, Ajax and more.',
        brands: ['Texecom', 'Securico', 'Smart I', 'Ajax'],
      },
      {
        title: 'Access control',
        text: 'Door events and control, including Gallagher.',
        brands: ['Gallagher'],
      },
      {
        title: 'Video analytics',
        text: 'Events from Ambicam, Trueview, Boparis and Blue.',
        brands: ['Ambicam', 'Trueview', 'Boparis', 'Blue'],
      },
    ],
  },
  why: {
    title: 'Why Intellve for Warehousing & Logistics.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta, ITC and Bisleri.',
    items: [
      ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Each site, its own view', 'Device access groups let each warehouse team see only its own cameras.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show customers, insurers and auditors what happened, with footage and response records kept on file.',
  },
  faqs: [
    ['Do we need to replace the cameras at our warehouses?', 'No. MonitoringHub connects to the cameras and recorders you already have, from leading brands.'],
    ['Can MonitoringHub help resolve parcel disputes?', 'Yes. Replay up to four cameras in sync, export the clip, and keep footage backed up off the recorder.'],
    ['Can one team monitor all our warehouses?', 'Yes. Every site appears on one screen, and alerts are shared across the central team.'],
    ['Does it work with our access control and fire alarms?', 'Yes. Door events and fire alarm events arrive as alerts, with the camera view attached.'],
    ['Can each warehouse see only its own cameras?', 'Yes. Device access groups limit each user to the sites and cameras they cover.'],
    ['How long does it take to bring our sites on board?', 'It depends on your site count and equipment. You can start with one warehouse and add the rest in phases.'],
  ],
  closing: {
    title: 'Ready to See Every Dock and Gate?',
    text: 'Tell us about your warehouses. We’ll show you how MonitoringHub brings them together.',
  },
}
