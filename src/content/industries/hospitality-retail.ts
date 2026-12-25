import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Hospitality_Retail_Website_Copy_Draft.docx, unaltered except the `why` list (see `why` in index.ts).
export const hospitality: IndustryPage = {
  name: 'Hospitality & Retail',
  description: 'See every store, hotel and common area from one place, find footage fast and protect closed stores overnight from a central team.',
  hero: {
    title: 'Every Store and Property. One View.',
    text: 'See every store, hotel and common area from one place, find footage fast and protect closed stores overnight from a central team. Intellve MonitoringHub, the Unified Operational Intelligence platform, brings the cameras and alarms at every location onto one screen.',
    proof: ['Any CCTV brand', 'Footage safe off the recorder', 'Standards checked on video'],
    image: '/industries/hospitality.webp',
    detail: { src: '/home/hospitality.webp', position: 'object-[50%_30%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'How are our locations doing right now?',
        text: 'Each store or hotel runs its own cameras, with no central view.',
        answers: [0, 6],
      },
      {
        title: 'Where’s the footage of that incident?',
        text: 'Finding video for a dispute or an investigation takes hours.',
        answers: [2, 7],
      },
      {
        title: 'What if the recorder is stolen?',
        text: 'A break-in takes the recorder, and the evidence with it.',
        answers: [5],
      },
      {
        title: 'Who’s inside after closing?',
        text: 'Intrusions at closed stores are found when staff arrive.',
        answers: [3],
      },
      {
        title: 'Are standards kept everywhere?',
        text: 'Cleaning, hygiene and service checks depend on site visits.',
        answers: [1],
      },
      {
        title: 'Why a guard at every store, every night?',
        text: 'Night security costs rise with every new location.',
        answers: [4],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Hospitality & Retail.',
    text: 'MonitoringHub connects the cameras and alarms every store and property already has, and lets one central team run them.',
    steps: [
      ['Connect', 'Bring every location’s cameras, recorders and alarm panels onto one platform, whatever the brand.'],
      ['Respond', 'After-hours intrusion, panic and fire alerts reach the central team with live video and a procedure to follow.'],
      ['Prove', 'Footage is backed up off the recorder, and every alert and response is recorded.'],
    ],
    roles: [
      ['Security Head', 'Every location watched by one team, with the real alerts first.'],
      ['CFO / COO', 'Central monitoring at night, and footage that settles disputes and claims.'],
      ['IT / Facilities', 'Existing cameras kept, with offline devices flagged at every location.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Watch every location',
        text: 'Live view of stores, lobbies, common areas and car parks, on one screen.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Check standards remotely',
        text: 'Review cleaning, hygiene and service standards on video, without a site visit.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Find footage fast',
        text: 'Replay up to four cameras in sync and export the clip for an investigation or a dispute.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Guard closed stores',
        text: 'Intrusion alarms raise alerts with the camera view attached, so one team protects every closed store.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Respond to emergencies',
        text: 'Panic and fire alarm events reach the central team at once, with a procedure to follow.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Keep footage after a break-in',
        text: 'Footage is backed up off the recorder, so a stolen recorder doesn’t take the evidence.',
        hubs: ['VaultHub'],
      },
      {
        title: 'Compare locations',
        text: 'Alerts, response times and camera uptime for every store or property, in scheduled reports.',
        hubs: ['InsightHub'],
      },
      {
        title: 'Keep cameras working',
        text: 'Offline cameras and recorders are flagged before the footage is needed.',
        hubs: ['PulseHub'],
      },
    ],
    start: 'Start with WatchHub, AlarmHub and InsightHub, then add BroadcastHub, VaultHub or PulseHub as you grow.',
  },
  estates: {
    ids: ['branches'],
    captions: {
      branches: ['Hotels', 'Stores', 'Lobbies', 'Car parks', 'Intrusion alarm'],
    },
  },
  story: {
    title: 'Where MonitoringHub Helps in Hospitality & Retail.',
    text: [],
    situations: [
      ['Store chains', 'One team guards every store after closing.'],
      ['Hotels and resorts', 'Lobbies, common areas and car parks stay in view, with emergencies handled to procedure.'],
      ['Malls and showrooms', 'Footage is found fast when a dispute or claim comes in.'],
      ['Restaurant chains', 'Hygiene and service checks happen on video across every outlet.'],
    ],
    note: 'Intellve monitors 20,000+ sites across banking, manufacturing, energy, transport and education.',
    cta: {
      label: 'Talk to Our Experts',
      href: '/contact',
    },
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so every location keeps the equipment it already has.',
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
    title: 'Why Intellve for Hospitality & Retail.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta, ITC and Bisleri.',
    items: [
      ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Each location, its own view', 'Device access groups let each store or property team see only its own cameras.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show insurers, auditors and brand teams that every location was watched and every incident handled. It also supports your duties under the Digital Personal Data Protection (DPDP) Act, by keeping footage of guests and shoppers to the teams that need it.',
  },
  faqs: [
    ['Do we need to replace the cameras at our stores or hotels?', 'No. MonitoringHub connects to the cameras and recorders you already have, from leading brands.'],
    ['What happens if a recorder is stolen?', 'With VaultHub, footage is backed up off the recorder, so the evidence survives a break-in.'],
    ['Can one team monitor all our locations overnight?', 'Yes. Every location appears on one screen, and after-hours alerts reach the central team with live video.'],
    ['Can we check standards without visiting each site?', 'Yes. Cleaning, hygiene and service can be reviewed on video from one place.'],
    ['Can each store or property see only its own cameras?', 'Yes. Device access groups limit each user to the locations and cameras they cover.'],
    ['How long does it take to bring our locations on board?', 'It depends on your location count and equipment. You can start with a few sites and add the rest in phases.'],
  ],
  closing: {
    title: 'Ready to See Every Location at Once?',
    text: 'Tell us about your stores or properties. We’ll show you how MonitoringHub brings them together.',
  },
}
