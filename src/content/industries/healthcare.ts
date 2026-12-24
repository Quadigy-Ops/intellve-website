import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Healthcare_Website_Copy_Draft.docx, unaltered except the `why` list (see `why` in index.ts).
export const healthcare: IndustryPage = {
  name: 'Healthcare',
  description: 'Keep restricted zones, maternity wards and entrances secure, get the right staff to an emergency fast, and show inspectors every incident was handled.',
  hero: {
    title: 'Every Ward, Entrance and Corridor. One View.',
    text: 'Keep restricted zones, maternity wards and entrances secure, get the right staff to an emergency fast, and show inspectors that every incident was handled. Intellve MonitoringHub, the Unified Operational Intelligence platform, brings the cameras, alarms and access control across every hospital building into one view.',
    proof: ['Restricted zones watched', 'Emergency alerts to the right staff', 'Every incident on record'],
    image: '/home/clinic-corridor.webp',
    detail: { src: '/home/hospital.webp', position: 'object-[50%_60%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'Who’s in the restricted zone?',
        text: 'Doors to restricted areas are logged, but entries aren’t seen on video.',
        answers: [1],
      },
      {
        title: 'Is the maternity ward secure?',
        text: 'A door held open on a sensitive ward needs an answer at once.',
        answers: [2],
      },
      {
        title: 'Who heard the emergency alarm?',
        text: 'Alarms sound on one floor while the people who must act are elsewhere.',
        answers: [3, 5],
      },
      {
        title: 'Can we watch every building at night?',
        text: 'Large campuses have more entrances than guards.',
        answers: [0],
      },
      {
        title: 'Can we prove it to inspectors?',
        text: 'Incident records sit in registers and separate systems.',
        answers: [6],
      },
      {
        title: 'Why a control room in every building?',
        text: 'Each building or hospital in a group runs its own security.',
        answers: [4, 7],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Healthcare.',
    text: 'MonitoringHub connects the cameras, alarms and access control each hospital already has, and lets one central team run them.',
    steps: [
      ['Connect', 'Bring every building’s cameras, recorders, alarm panels and door controllers onto one platform, whatever the brand.'],
      ['Respond', 'Restricted-zone, panic and fire alerts reach the central team with live video, and the right staff are notified at once.'],
      ['Prove', 'Every alert, notification and response is recorded for inspections and reviews.'],
    ],
    roles: [
      ['Security Head', 'Every entrance and sensitive ward in view, with the real alerts first.'],
      ['CFO / COO', 'One central team across buildings or hospitals, and records ready for inspections.'],
      ['IT / Facilities', 'Existing devices kept, with offline cameras and controllers flagged.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Watch every building',
        text: 'Live view of entrances, corridors and car parks across every building, on one screen.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Guard restricted zones',
        text: 'Door forced, door held open and access denied events become alerts, with the camera view attached.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Protect maternity wards',
        text: 'Door and exit alerts around maternity and neonatal units reach the central team at once.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Respond to panic alarms',
        text: 'Panic and fire alarm events arrive with a procedure to follow.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Lock down a door',
        text: 'Lock or unlock supported doors remotely, with every command logged.',
        hubs: ['ControlHub'],
      },
      {
        title: 'Call the right people',
        text: 'Security, nursing and facility teams are notified by email, SMS or WhatsApp.',
        hubs: ['BroadcastHub'],
      },
      {
        title: 'Keep footage for reviews',
        text: 'Footage is backed up off the recorder and kept as long as your policy requires.',
        hubs: ['VaultHub'],
      },
      {
        title: 'Keep devices working',
        text: 'Offline cameras and controllers are flagged, and service tickets are tracked to closure.',
        hubs: ['PulseHub', 'AssetHub'],
      },
    ],
    start: 'Start with AlarmHub, BroadcastHub and AssetHub, then add WatchHub, ControlHub, VaultHub or PulseHub as you grow.',
  },
  estates: {
    ids: ['campuses'],
    captions: {
      campuses: ['Entrances', 'Wards', 'Maternity', 'Corridors', 'Restricted zone', 'Door held open'],
    },
  },
  story: {
    title: 'Where MonitoringHub Helps in Healthcare.',
    text: [],
    situations: [
      ['Hospital groups', 'One team watches every hospital in the group.'],
      ['Maternity and neonatal units', 'Exits and doors around the most sensitive wards stay under watch.'],
      ['Emergency departments', 'Panic alarms reach security and the right staff at once.'],
      ['Diagnostic and clinic chains', 'Small sites are watched centrally after hours.'],
    ],
    note: 'Intellve monitors 20,000+ sites across banking, manufacturing, energy, transport and education.',
    cta: {
      label: 'Talk to Our Experts',
      href: '/contact',
    },
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so every hospital keeps the equipment it already has.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand through ONVIF, the open video standard, including Hikvision, CP Plus, Dahua and Uniview.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview'],
      },
      {
        title: 'Alarm panels',
        text: 'Intrusion, panic and fire events from panels by Texecom, Securico, Smart I, Ajax and more.',
        brands: ['Texecom', 'Securico', 'Smart I', 'Ajax'],
      },
      {
        title: 'Access control',
        text: 'Door events and remote lock and unlock, including Gallagher.',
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
    title: 'Why Intellve for Healthcare.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Access by role', 'Device access groups decide which cameras and zones each user can see.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show inspectors and accreditation bodies that restricted areas were secured and every incident was handled. Footage of patients and visitors is personal data under the Digital Personal Data Protection (DPDP) Act, and you choose which users can see each camera.',
  },
  faqs: [
    ['Do we need to replace the cameras in our hospitals?', 'No. MonitoringHub connects to the cameras and recorders you already have, from leading brands.'],
    ['Can MonitoringHub alert staff to an emergency?', 'Yes. Panic and fire alarm events reach the central team at once, and BroadcastHub notifies the right staff by email, SMS or WhatsApp.'],
    ['How does it help secure maternity wards?', 'Door and exit events around the ward become alerts with the camera view attached, so the central team can act at once.'],
    ['Does MonitoringHub watch patient rooms?', 'MonitoringHub shows only the cameras you connect. You decide where cameras go, and every action in the platform is on record.'],
    ['Can each hospital see only its own cameras?', 'Yes. Device access groups limit each user to the hospitals and cameras they cover.'],
    ['How long does it take to bring our hospitals on board?', 'It depends on your site count and equipment. You can start with one hospital and add the rest in phases.'],
  ],
  closing: {
    title: 'Ready to See Every Ward and Entrance?',
    text: 'Tell us about your hospitals. We’ll show you how MonitoringHub brings them together.',
  },
}
