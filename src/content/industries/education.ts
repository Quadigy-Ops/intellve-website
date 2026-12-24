import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Education_Website_Copy_Draft.docx, unaltered except the `why` list (see `why` in index.ts).
export const education: IndustryPage = {
  name: 'Education',
  description: 'Watch every campus centrally, act on safety alerts and audit classrooms without travelling between sites, with Intellve MonitoringHub.',
  hero: {
    title: 'Every Campus, Every Classroom, One View.',
    text: 'Schools, colleges and education groups can watch every campus centrally, act on safety alerts and audit classrooms without travelling between sites. It all runs on Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['Any CCTV brand', 'Exam halls in view', 'No campus visits for audits'],
    image: '/industries/campus.webp',
    detail: { src: '/home/campus.webp', position: 'object-[50%_60%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'Why can’t we see every campus?',
        text: 'Each campus runs its own CCTV, on its own software.',
        answers: [0],
      },
      {
        title: 'Is anyone in that empty classroom?',
        text: 'Rooms are used for the wrong purposes outside lecture hours.',
        answers: [2],
      },
      {
        title: 'Was every student collected?',
        text: 'A child left behind in a classroom is found too late.',
        answers: [3, 5],
      },
      {
        title: 'Who’s at the gate after hours?',
        text: 'Trespassers enter campuses that no one is watching.',
        answers: [4, 6],
      },
      {
        title: 'Can we watch every exam hall?',
        text: 'Invigilators can’t see a large hall at once, so malpractice goes unnoticed.',
        answers: [1],
      },
      {
        title: 'Why does every audit mean a trip?',
        text: 'Staff travel from campus to campus to check what a camera could show.',
        answers: [7],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Education.',
    text: 'MonitoringHub connects the cameras and alarms every campus already has, and lets one central team run them.',
    steps: [
      ['Connect', 'Bring every campus’s cameras, recorders and alarms onto one platform, whatever the brand.'],
      ['Respond', 'Alerts for after-hours movement, intrusion or an offline camera reach the central team with live video and a procedure to follow.'],
      ['Prove', 'Every alert, audit and response is recorded, and recording is verified centrally.'],
    ],
    roles: [
      ['Security Head', 'One team watching every campus, with alerts handled the same way everywhere.'],
      ['CFO / COO', 'Audits without travel, and equipment serviced before it fails.'],
      ['IT / Facilities', 'The health and recording of every camera, checked from one screen.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Watch every campus',
        text: 'Live view and playback for all campuses, on one screen.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Supervise exam halls',
        text: 'Every exam room in view from one desk, with incidents saved as clips.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Audit classrooms remotely',
        text: 'Check how classrooms are used and run quality audits on video, without a site visit.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Catch after-hours activity',
        text: 'Alerts from connected video analytics or alarms when a closed room shows movement, including students left behind.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Stop trespassers',
        text: 'Gate and perimeter alarms raise alerts with the camera view attached.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Alert the right people',
        text: 'Principals and campus heads hear about incidents by email, SMS or WhatsApp.',
        hubs: ['BroadcastHub'],
      },
      {
        title: 'Keep footage for investigations',
        text: 'Footage is backed up off the recorder and kept as long as your policy requires.',
        hubs: ['VaultHub'],
      },
      {
        title: 'Keep every camera recording',
        text: 'Offline cameras and recorders are flagged, and recording is verified centrally.',
        hubs: ['PulseHub'],
      },
    ],
    start: 'Start with WatchHub, AlarmHub and PulseHub, then add BroadcastHub, VaultHub or InsightHub as you grow.',
  },
  estates: {
    ids: ['campuses'],
    captions: {
      campuses: ['Campus gates', 'Classrooms', 'Exam halls', '', '', 'After-hours alert'],
    },
  },
  story: {
    title: 'How Lighthouse Learning Runs 20+ Campuses on MonitoringHub.',
    text: ['Lighthouse Learning’s campuses each ran their own cameras, so checking them meant visiting every site. MonitoringHub now monitors 5,000+ cameras from one place, with device health and recording verified centrally.'],
    stats: [
      ['20+', 'Campuses on one platform'],
      ['5,000+', 'Cameras monitored centrally'],
      ['Recording verified', 'Without visiting each campus'],
      ['1 team', 'Watching every campus'],
    ],
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so every campus keeps the equipment it already has.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand through ONVIF, the open video standard, including Hikvision, CP Plus, Dahua and Uniview.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview'],
      },
      {
        title: 'Alarm panels',
        text: 'Intrusion panels from Texecom, Securico, Smart I, Ajax and more.',
        brands: ['Texecom', 'Securico', 'Smart I', 'Ajax'],
      },
      {
        title: 'Video analytics',
        text: 'Events from Ambicam, Trueview, Boparis and Blue.',
        brands: ['Ambicam', 'Trueview', 'Boparis', 'Blue'],
      },
      {
        title: 'Access control',
        text: 'Door events and control, including Gallagher.',
        brands: ['Gallagher'],
      },
    ],
  },
  why: {
    title: 'Why Intellve for Education.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Each campus, its own view', 'Device access groups let each campus team see only its own cameras.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show parents, regulators and auditors that campus cameras are working, recording and watched. The Digital Personal Data Protection (DPDP) Act gives children’s data extra protection, and limiting each user to their own campus helps you provide it.',
  },
  faqs: [
    ['Do we need to replace the cameras at our campuses?', 'No. MonitoringHub connects to the cameras and recorders each campus already has, from leading brands.'],
    ['Can one team monitor all our campuses?', 'Yes. Every campus appears on one screen, and alerts are shared across the central team.'],
    ['Can MonitoringHub help supervise exams?', 'Yes. Every exam hall can be watched live from one desk, and incidents are saved as clips.'],
    ['Can each campus see only its own cameras?', 'Yes. Device access groups limit each user to the campuses and cameras they cover.'],
    ['How do we know cameras are recording?', 'PulseHub flags any camera or recorder that goes offline, and recording is verified centrally.'],
    ['How long does it take to bring our campuses on board?', 'It depends on your campus count and equipment. You can start with a pilot campus and add the rest in phases.'],
  ],
  closing: {
    title: 'Ready to See Every Campus at Once?',
    text: 'Tell us about your campuses. We’ll show you how MonitoringHub brings them together.',
  },
}
