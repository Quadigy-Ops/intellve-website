import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Data_Centres_Critical_Facilities_Website_Copy_Draft.docx, unaltered except the `why` list (see `why` in index.ts).
export const dataCentres: IndustryPage = {
  name: 'Data Centres & Critical Facilities',
  description: 'Know who entered which hall or cage, act on intrusion and equipment alerts at once, and prove every action to auditors and customers.',
  hero: {
    title: 'Every Hall, Cage and Perimeter. One Record.',
    text: 'Know who entered which hall or cage, act on intrusion and equipment alerts at once, and prove every action to auditors and customers. Intellve MonitoringHub, the Unified Operational Intelligence platform, brings access control, alarms, video and site sensors at every facility into one logged view.',
    proof: ['Access, intrusion and video together', 'Every action logged', 'Each customer’s cameras kept separate'],
    image: '/home/server-aisle.webp',
    detail: { src: '/home/data-hall.webp', position: 'object-[50%_40%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'Who opened that cage door?',
        text: 'Access logs and video sit in separate systems, so entries aren’t checked.',
        answers: [0],
      },
      {
        title: 'Breach, or just a held door?',
        text: 'Door alarms flood the console, and real breaches hide among them.',
        answers: [1],
      },
      {
        title: 'Is the perimeter really covered?',
        text: 'Gaps between fence, gate and building systems go unnoticed.',
        answers: [2, 7],
      },
      {
        title: 'Is the power backup still running?',
        text: 'UPS, air-conditioning and other site equipment are watched apart from security.',
        answers: [3],
      },
      {
        title: 'Can we prove it to the auditor?',
        text: 'Evidence for every entry and response has to be pulled from several systems.',
        answers: [5, 6],
      },
      {
        title: 'Why a control room at every facility?',
        text: 'Separate teams at each site cost more than one central team.',
        answers: [4],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Data Centres.',
    text: 'MonitoringHub connects the access control, alarms, cameras and site sensors each facility already has, and records every event and action.',
    steps: [
      ['Connect', 'Bring access control, intrusion and fire panels, cameras and remote terminal units onto one platform, whatever the brand.'],
      ['Respond', 'Door, intrusion and equipment alerts arrive with the camera view and the procedure to follow, and supported doors and panels can be controlled remotely.'],
      ['Prove', 'Every event, command and response is logged, ready for audits and customer reviews.'],
    ],
    roles: [
      ['Security Head', 'Every entry checked on video, at every facility.'],
      ['CFO / COO', 'One central team for several facilities, and audit evidence without the scramble.'],
      ['IT / Facilities', 'Security and site equipment such as UPS and air-conditioning in one view.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Watch halls, cages and perimeter',
        text: 'Live view and synchronised playback across every facility.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Catch forced and held doors',
        text: 'Door forced, door held open and access denied events become prioritised alerts.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Act on perimeter intrusion',
        text: 'Intrusion alarms raise alerts with the camera view attached.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Watch site equipment',
        text: 'Alerts from remote terminal units when UPS, air-conditioning or other connected equipment changes state.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Lock down remotely',
        text: 'Lock doors and arm intrusion panels on supported devices, with every command logged.',
        hubs: ['ControlHub'],
      },
      {
        title: 'Keep the evidence',
        text: 'Footage is backed up off the recorder and kept as long as your policy requires.',
        hubs: ['VaultHub'],
      },
      {
        title: 'Report for audits',
        text: 'Alert, response and uptime reports, scheduled for compliance teams.',
        hubs: ['InsightHub'],
      },
      {
        title: 'Keep devices healthy',
        text: 'Offline cameras, controllers and panels are flagged before they leave a gap.',
        hubs: ['PulseHub'],
      },
    ],
    start: 'Start with AlarmHub, ControlHub and InsightHub, then add WatchHub, VaultHub or PulseHub as you grow.',
  },
  estates: {
    ids: ['campuses'],
  },
  story: {
    title: 'Where MonitoringHub Helps Critical Facilities.',
    text: [],
    situations: [
      ['Colocation data centres', 'Each customer sees only the cameras and events for their own cages.'],
      ['Enterprise data centres', 'Security and site equipment are watched by one team, with every action logged.'],
      ['Disaster-recovery sites', 'Remote facilities are watched centrally, with little or no staff on site.'],
      ['Edge and unmanned sites', 'Small facilities raise alerts to a central team the moment something changes.'],
    ],
    note: 'Intellve already monitors UPS, air-conditioning and lights alongside security for a public sector bank’s 3,500+ ATMs and branches.',
    kit: ['UPS', 'Air-conditioning', 'Lights', 'Security'],
    cta: {
      label: 'Talk to Our Experts',
      href: '/contact',
    },
  },
  compatibility: {
    title: 'Keep Your Doors, Panels and Cameras.',
    text: 'MonitoringHub offers 120+ integrations, so every facility keeps the equipment it already has.',
    items: [
      {
        title: 'Access control',
        text: 'Door events and remote lock and unlock, including Gallagher.',
        brands: ['Gallagher'],
      },
      {
        title: 'Alarm panels',
        text: 'Intrusion and fire panels from Texecom, Securico, Smart I, Ajax and more.',
        brands: ['Texecom', 'Securico', 'Smart I', 'Ajax'],
      },
      {
        title: 'Cameras and recorders',
        text: 'Any brand through ONVIF, the open video standard, including Hikvision, CP Plus, Dahua and Uniview.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview'],
      },
      {
        title: 'Site equipment',
        text: 'RAX remote terminal units for connected equipment, plus a documented REST API.',
        brands: ['RAX'],
      },
    ],
  },
  why: {
    title: 'Why Intellve for Critical Facilities.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
      ['Open by design', 'Open standards and manufacturer toolkits, with no vendor lock-in.'],
      ['Each customer kept separate', 'Device access groups keep every customer’s cameras and events apart.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show auditors and customers who accessed what and when, and how every alert was handled.',
  },
  faqs: [
    ['Can MonitoringHub show video for every access event?', 'Yes. Door events from access control arrive as alerts with the camera view attached, so every entry can be checked.'],
    ['Can colocation customers see only their own areas?', 'Yes. Device access groups limit each user to the cameras and zones they’re allowed to see.'],
    ['Does it monitor equipment such as UPS and air-conditioning?', 'Yes, through connected remote terminal units and sensors, alongside security events.'],
    ['Can we control doors remotely?', 'Yes, on supported access control such as Gallagher, with every command logged.'],
    ['Can MonitoringHub run on-premises?', 'Yes. It runs on-premises, in a private cloud, as SaaS or as a hybrid.'],
    ['How long does it take to bring our facilities on board?', 'It depends on your facility count and equipment. You can start with one site and add the rest in phases.'],
  ],
  closing: {
    title: 'Ready to Log Every Entry and Alert?',
    text: 'Tell us about your facilities. We’ll show you how MonitoringHub brings them together.',
  },
}
