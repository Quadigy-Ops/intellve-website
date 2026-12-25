import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Oil_Gas_Website_Copy_Draft_v2.docx, unaltered except the `why` list (see `why` in index.ts).
export const energy: IndustryPage = {
  name: 'Energy, Oil & Utilities',
  description: 'CCTV, fire alarms, sensors and video analytics from refineries, terminals, pipelines and outlets in one control room, with Intellve MonitoringHub.',
  hero: {
    title: 'Refineries, Pipelines, Outlets. One Control Room.',
    text: 'When an alarm goes off at a refinery, terminal, pipeline or outlet, your control room sees it and handles it in time. Intellve MonitoringHub, the Unified Operational Intelligence platform, brings CCTV, fire alarms, sensors and video analytics from every site into one view.',
    proof: ['Refineries to city gas networks', '120+ integrations', 'No rip-and-replace'],
    image: '/industries/energy.webp',
    detail: { src: '/home/energy.webp', position: 'object-[50%_55%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'Fire at a depot. Who sees it first?',
        text: 'Fire, gas and perimeter alarms need action in minutes, not after a phone call.',
        answers: [1, 4],
      },
      {
        title: 'Our sites are far apart.',
        text: 'Pipelines, depots and outlets are spread out, and many are unmanned.',
        answers: [2],
      },
      {
        title: 'Every system has its own screen.',
        text: 'CCTV, fire and gas detection, access control and SCADA each run separately.',
        answers: [0],
      },
      {
        title: 'The alarm came in. Then what?',
        text: 'Alerts reach the control room late, or without the video to judge them.',
        answers: [3],
      },
      {
        title: 'Where’s the record?',
        text: 'Safety and security audits want proof of monitoring and response.',
        answers: [6, 7],
      },
      {
        title: 'Every inspection is a long drive.',
        text: 'Devices fail between inspections, and every site visit costs time and money.',
        answers: [5],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Oil and Gas Sites.',
    text: 'MonitoringHub connects the cameras, fire alarm panels, sensors, remote terminal units (RTUs), access control and video analytics at every site to one central control room, organised by region, site and zone.',
    steps: [
      ['Connect', 'Link each site’s existing safety and security systems. No new hardware.'],
      ['Respond', 'Each alarm arrives with live video from linked cameras and the standard operating procedure (SOP) to follow, and escalates if no one acts.'],
      ['Prove', 'Every alarm, command and closure is logged, ready for safety and security audits.'],
    ],
    roles: [
      ['Security / Safety Head', 'Fire, gas and perimeter alarms from all your sites in one place, every response on record.'],
      ['CFO / COO', 'Fewer inspection trips, and incidents caught before they become losses.'],
      ['IT / Facilities', 'Keep your systems, and know the moment a camera, panel or RTU fails.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Watch any site, live',
        text: 'Refineries, tank farms, jetties, gantries and outlets, on screen or a video wall.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Act on fire and gas alarms',
        text: 'Fire panel events and sensor alarms from remote terminal units arrive with live video and the steps to follow.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Catch perimeter breaches',
        text: 'Intrusion and safety alerts from connected video analytics, handled by SOP.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Sound the alarm remotely',
        text: 'Trigger hooters and sirens on supported devices. Every command is logged.',
        hubs: ['ControlHub'],
      },
      {
        title: 'Alert site teams in an emergency',
        text: 'Notify the right people by email, SMS or WhatsApp, by rule or by hand.',
        hubs: ['BroadcastHub'],
      },
      {
        title: 'Find failures before inspections do',
        text: 'An offline camera, panel or controller raises a service ticket automatically.',
        hubs: ['PulseHub', 'AssetHub'],
      },
      {
        title: 'Keep the evidence',
        text: 'Footage is backed up away from the site, even when a recorder fails.',
        hubs: ['VaultHub'],
      },
      {
        title: 'Report for audits',
        text: 'Safety, uptime and response-time dashboards, by region and site.',
        hubs: ['InsightHub'],
      },
    ],
    start: 'Start with WatchHub, AlarmHub and PulseHub, and add more Hubs as you grow, including AssetHub for equipment service history.',
  },
  estates: {
    ids: ['campuses', 'corridors'],
    captions: {
      campuses: ['Refinery perimeter', 'Tank farm', 'Gantries', 'Jetties', 'Terminal', 'Perimeter breach'],
      corridors: ['Pipelines', 'Outlets', 'Gas alarm'],
    },
  },
  story: {
    title: 'How a Refinery Secured a 23 km Perimeter.',
    text: ['A 15 million-tonne refinery in South India had cameras only in its process areas and two security teams working apart, so trespass and pilferage went unnoticed. Intellve connected 300+ new and existing cameras with a new perimeter intrusion system, run from two command centres that back each other up, and trespass and pilferage fell sharply. Intellve also runs 45 city gas sites, from city gate stations to compressed natural gas (CNG) outlets, on one platform, and that experience is now built into MonitoringHub.'],
    stats: [
      ['23 km', 'Perimeter under intrusion detection'],
      ['300+', 'New and existing cameras on one platform'],
      ['2 command centres', 'Backing each other up, so monitoring carries on if one goes down'],
      ['OSIPP', 'Security run to Oil Sector Infrastructure Protection Plan requirements'],
    ],
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so safety and security systems from different vendors work as one.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand, including Hikvision, CP Plus, Dahua and Uniview, plus Luxriot video management software.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview', 'Luxriot'],
      },
      {
        title: 'Panels and access control',
        text: 'Fire panels such as Securico and Smart I send their events, intrusion panels such as Texecom and Ajax can be armed and disarmed remotely on supported models, and Gallagher access control connects too.',
        brands: ['Texecom', 'Securico', 'Smart I', 'Ajax', 'Gallagher'],
      },
      {
        title: 'Sensors and field systems',
        text: 'IoT sensors and field equipment, connected through RTUs such as RAX.',
        brands: ['RAX'],
      },
      {
        title: 'Video analytics',
        text: 'Alerts from Ambicam, Trueview, Boparis and Blue.',
        brands: ['Ambicam', 'Trueview', 'Boparis', 'Blue'],
      },
    ],
  },
  why: {
    title: 'Built for Safety-Critical Sites.',
    text: 'Trusted by Vedanta and 70+ enterprises.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Ready for restricted networks', 'On-premises or private cloud, on Windows or Linux.'],
      ['Data kept separate', 'Restrict cameras and sites by user, region or business unit.'],
      ['Every action on record', 'Audit logs that can’t be edited, and a record of every manual command.'],
      ['Secure access', 'Encrypted credentials, one session per user and account lockout.'],
    ],
    compliance: 'MonitoringHub helps oil and gas operators show the controls that OSIPP audits look for: cameras recording, alarms handled, every response logged.',
  },
  faqs: [
    ['Do we need to replace our cameras and fire panels?', 'No. MonitoringHub connects to the cameras, recorders, fire and intrusion panels and sensors already installed, from leading brands.'],
    ['Can MonitoringHub run on an isolated or restricted network?', 'Yes. Deploy it on-premises or in a private cloud, on Windows or Linux.'],
    ['Can it handle fire and gas alarms?', 'Yes. Fire panel events, and gas or other sensor alarms brought in through remote terminal units, arrive with live video from linked cameras and the steps to follow, and every response is logged.'],
    ['How do you monitor remote, unmanned sites?', 'Cameras, sensors and RTUs at each site report to one control room, and PulseHub flags any device that goes offline.'],
    ['Can site teams be alerted in an emergency?', 'Yes. BroadcastHub notifies site teams by email, SMS or WhatsApp, automatically by rule or manually.'],
    ['How long does it take to bring our sites on board?', 'It depends on the number of sites and the systems installed. Because MonitoringHub works with existing devices, sites can be added in phases, starting with a pilot.'],
  ],
  closing: {
    title: 'Is Every Site Covered Tonight?',
    text: 'Tell us how many sites you run. We’ll show you how MonitoringHub brings their safety and security systems together.',
  },
}
