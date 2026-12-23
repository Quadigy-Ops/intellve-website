import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Transport_Infrastructure_Website_Copy_Draft.docx, unaltered except the `why` list (see `why` in index.ts).
export const transport: IndustryPage = {
  name: 'Transport & Infrastructure',
  description: 'Watch every station, depot and terminal, act on every alert and prove every response, with the cameras and alarms already in place.',
  hero: {
    title: 'Every Station, Depot and Terminal. One Screen.',
    text: 'Watch every site on your network, act on every alert and prove every response, with the cameras and alarms already in place. Intellve MonitoringHub, the Unified Operational Intelligence platform, is built for railways, metros, airports, ports and highways.',
    proof: ['75,000-camera railway network', 'RDSO-approved', 'No rip-and-replace'],
    image: '/industries/transport.webp',
    detail: { src: '/home/transport.webp', position: 'object-[50%_50%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'Thousands of cameras. Who’s watching?',
        text: 'Stations and terminals run around the clock, but no operator can watch every screen.',
        answers: [1],
      },
      {
        title: 'A different system at every station.',
        text: 'Each station, depot or terminal bought its own cameras and recorders, from different brands.',
        answers: [0],
      },
      {
        title: 'Someone on the tracks after dark. Who knew?',
        text: 'Trespass and intrusion alerts need action in seconds, not after the shift.',
        answers: [3, 6],
      },
      {
        title: 'Is that camera even working?',
        text: 'A dead camera on a remote stretch goes unnoticed until the footage is needed.',
        answers: [4],
      },
      {
        title: 'Can you show what happened?',
        text: 'Investigators and authorities want footage and response records, fast.',
        answers: [2, 5],
      },
      {
        title: 'Every new station adds cost.',
        text: 'Local control rooms, guards and site visits multiply as the network grows.',
        answers: [7],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Transport.',
    text: 'MonitoringHub brings the cameras, recorders, analytics and alarm panels at every station, depot and terminal into one browser-based console, organised by zone, station and device.',
    steps: [
      ['Connect', 'Link existing equipment across every station and zone. No new hardware.'],
      ['Respond', 'Each alert arrives with live video, its place on the site map and the standard operating procedure (SOP) to follow. Unhandled alerts escalate automatically.'],
      ['Prove', 'Every action is logged, and incident reports are ready for investigators.'],
    ],
    roles: [
      ['Security Head', 'Every station on one screen, every response on record.'],
      ['CFO / COO', 'Fewer local control rooms and site visits as the network grows.'],
      ['IT / Facilities', 'Keep mixed-brand equipment, and know the moment a device goes offline.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Watch any station, live',
        text: 'Platforms, concourses, depots and gates, on screen or across a video wall.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Act on analytics alerts',
        text: 'Intrusion, loitering and perimeter alerts from connected video analytics, each with its SOP.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Replay an incident',
        text: 'Play back several cameras side by side, in sync, and export the clip.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Act remotely',
        text: 'Sound sirens, trigger relays or unlock doors on supported devices. Every command is logged.',
        hubs: ['ControlHub'],
      },
      {
        title: 'Catch failures early',
        text: 'An offline camera on a remote stretch raises a service ticket automatically.',
        hubs: ['PulseHub', 'AssetHub'],
      },
      {
        title: 'Keep the evidence safe',
        text: 'Footage is backed up away from the station, kept by zone or camera.',
        hubs: ['VaultHub'],
      },
      {
        title: 'Alert the right people',
        text: 'Station managers and response teams notified by email, SMS or WhatsApp.',
        hubs: ['BroadcastHub'],
      },
      {
        title: 'See the whole network',
        text: 'Uptime, response times and compliance, from zone down to station.',
        hubs: ['InsightHub'],
      },
    ],
    start: 'Start with WatchHub, AlarmHub and PulseHub, and add more Hubs as your network grows.',
  },
  estates: {
    ids: ['corridors'],
    captions: {
      corridors: ['Zone 01 · Stations', 'Zone 02 · Depots'],
    },
  },
  story: {
    title: 'A 75,000-Camera Railway, Run as One Network.',
    text: ['A large railway network ran cameras, video management systems and analytics from many brands across its stations and zones. Intellve’s command-centre software brought them into one view across every station and zone. That experience is built into MonitoringHub.'],
    stats: [
      ['RDSO', 'Approved to Indian Railways standards'],
      ['Every zone', 'Stations monitored from one view'],
      ['Many brands', 'From different suppliers at different stations'],
      ['1 platform', 'Cameras, video systems and analytics in one view'],
    ],
    cta: {
      label: 'Discuss Your Network',
      href: '/contact',
    },
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so stations bought at different times still work as one.',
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
      {
        title: 'Access control',
        text: 'Door events and remote control, including Gallagher.',
        brands: ['Gallagher'],
      },
      {
        title: 'Video analytics',
        text: 'Intrusion, loitering and perimeter alerts, including Ambicam, Trueview, Boparis and Blue.',
        brands: ['Ambicam', 'Trueview', 'Boparis', 'Blue'],
      },
    ],
  },
  why: {
    title: 'Built for Networks That Never Close.',
    text: 'Trusted by 70+ enterprise customers, including IndianOil, Vedanta and Dholera Smart City.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Data kept separate', 'Restrict cameras and stations by user, zone or agency.'],
      ['Every action on record', 'Audit logs that can’t be edited, and a record of every command.'],
      ['Secure access', 'Encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, including isolated networks.'],
    ],
    compliance: 'MonitoringHub helps operators show the controls that security audits expect: cameras recording, alerts handled, footage kept.',
  },
  faqs: [
    ['Do we need to replace our station cameras and recorders?', 'No. MonitoringHub connects to the equipment you already have, even when each station uses a different brand.'],
    ['Can one control room cover the whole network?', 'Yes. Every station and zone sits on one platform, with alerts shared across operators and escalated automatically if they aren’t handled in time.'],
    ['Is Intellve approved for Indian Railways?', 'Yes. Intellve holds Research Designs and Standards Organisation (RDSO) approval, alongside STQC, ISO 27001 and CMMI ML3.'],
    ['Does it work with video analytics?', 'Yes. Alerts from connected video analytics, such as intrusion or loitering, arrive in MonitoringHub with live video and the steps to follow.'],
    ['Can it run on an isolated network?', 'Yes. MonitoringHub can be deployed on-premises or in a private cloud, on Windows or Linux.'],
    ['How long does it take to bring our stations on board?', 'It depends on your station count and the equipment installed. Because MonitoringHub works with existing devices, stations can be added zone by zone, starting with a pilot, without disrupting operations.'],
  ],
  closing: {
    title: 'Ready to Bring Every Station Together?',
    text: 'Tell us how many stations and sites you run. We’ll show you how MonitoringHub brings them together.',
  },
}
