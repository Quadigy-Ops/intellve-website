import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Smart_City_Real_Estate_Website_Copy_Draft_v2.docx, unaltered except the `why` list (see `why` in index.ts).
export const smartCity: IndustryPage = {
  name: 'Smart City & Real Estate',
  description: 'Run cameras, alarms and field devices across wards, townships and properties from one browser-based console, on the systems already installed.',
  hero: {
    title: 'Every Ward, Tower and Gate. One Platform.',
    text: 'City authorities, township developers and property managers can run cameras, alarms and field devices from one browser-based console, using the systems already installed. That console is Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['20,000+ sites monitored', '120+ integrations', 'No rip-and-replace'],
    image: '/industries/city.webp',
    detail: { src: '/home/city.webp', position: 'object-[50%_45%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'Ten systems. Ten screens.',
        text: 'Surveillance, alarms and building systems each run separately, with no shared picture.',
        answers: [0],
      },
      {
        title: 'Which alert matters right now?',
        text: 'Thousands of routine events bury the one that needs action.',
        answers: [1],
      },
      {
        title: 'The camera was down that night.',
        text: 'Failed cameras and recorders go unnoticed until someone needs the footage.',
        answers: [3, 4],
      },
      {
        title: 'Every property does it differently.',
        text: 'Each tower, township or ward has its own guards, vendors and way of working.',
        answers: [2, 5],
      },
      {
        title: 'Who responded, and when?',
        text: 'Authorities, boards and residents want proof of response, not a paper register.',
        answers: [7],
      },
      {
        title: 'Costs climb with every site.',
        text: 'More guards, more patrols and another vendor contract for every new system.',
        answers: [6],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Cities and Properties.',
    text: 'MonitoringHub sits above the systems you already run and connects to them server to server, so field devices stay where they are. Your team works from one console, organised by zone, ward, property and device.',
    steps: [
      ['Connect', 'Link existing cameras, recorders, alarm panels and sensors. No new hardware.'],
      ['Respond', 'Each alert arrives with live video and the standard operating procedure (SOP) to follow, and escalates if no one acts.'],
      ['Prove', 'Every alert, command and closure is logged, ready for authorities and auditors.'],
    ],
    roles: [
      ['Command Centre / Security Head', 'Every ward or property in one control room, every response on record.'],
      ['CFO / COO', 'Fewer patrols and site visits, and one platform in place of many monitoring screens.'],
      ['IT / Facilities', 'Keep your equipment, and know the moment a camera or recorder fails.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Watch every ward and property, live',
        text: 'Live view, 7×7 mosaics and video walls across the city or portfolio.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Cut the noise, handle what matters',
        text: 'Rules and schedules filter routine events, so operators see only what needs action, with the steps to follow.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Act from the command centre',
        text: 'Sound sirens, trigger relays or unlock doors on supported devices. Every command is logged.',
        hubs: ['ControlHub'],
      },
      {
        title: 'Catch device failures early',
        text: 'An offline camera or recorder raises a service ticket automatically.',
        hubs: ['PulseHub', 'AssetHub'],
      },
      {
        title: 'Keep footage when recorders fail',
        text: 'Continuous or event-based backup, kept by site, zone or camera.',
        hubs: ['VaultHub'],
      },
      {
        title: 'Notify the right teams',
        text: 'Response teams and facility managers alerted by email, SMS or WhatsApp.',
        hubs: ['BroadcastHub'],
      },
      {
        title: 'Track every device and warranty',
        text: 'Asset register, warranty expiry and service history across every site.',
        hubs: ['AssetHub'],
      },
      {
        title: 'Report on every site',
        text: 'Uptime, response-time and compliance dashboards, from city down to ward or property.',
        hubs: ['InsightHub'],
      },
    ],
    start: 'Start with WatchHub, AlarmHub and PulseHub, and add more Hubs as your city or portfolio grows.',
  },
  estates: {
    ids: ['corridors', 'campuses'],
    captions: {
      corridors: ['Wards', 'Properties', 'Camera offline'],
      campuses: ['Township gates', 'Tower', 'Tower', 'Tower', 'Tower', 'Intrusion alarm'],
    },
  },
  story: {
    title: 'Proven in India’s Smart Cities.',
    text: ['For Varanasi Smart City, Intellve supplied and commissioned the Integrated Command and Control Centre (ICCC) software, with data analytics. It brought traffic control, number-plate and red-light detection, facial recognition, public address, smart parking and more into one command centre.', 'That city-scale experience is built into MonitoringHub.'],
    stats: [
      ['1.2 million', 'Residents served by the Varanasi command centre'],
      ['163.8 sq km', 'City area covered'],
      ['August 2020', 'Command centre commissioned'],
      ['14 city systems', 'Brought into one command centre'],
    ],
    cta: {
      label: 'About Intellve ICCC',
      href: '/platform/intellve-iccc',
    },
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so systems from different vendors come onto one platform.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand, including Hikvision, CP Plus, Dahua and Uniview, plus Luxriot video management software.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview', 'Luxriot'],
      },
      {
        title: 'Video analytics',
        text: 'Alerts from Ambicam, Trueview, Boparis and Blue.',
        brands: ['Ambicam', 'Trueview', 'Boparis', 'Blue'],
      },
      {
        title: 'Alarm panels and access control',
        text: 'Intrusion and fire panels and Gallagher access control, with remote arm and disarm on supported intrusion panels.',
        brands: ['Gallagher'],
      },
      {
        title: 'Sensors and building systems',
        text: 'IoT sensors and building equipment, connected through remote terminal units such as RAX.',
        brands: ['RAX'],
      },
    ],
  },
  why: {
    title: 'Ready for Tenders. Ready to Scale.',
    text: 'Trusted by Varanasi Smart City, Dholera Smart City, Thane Safe City and Aligarh Smart City.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards, manufacturer toolkits and a documented REST API, with no vendor lock-in.'],
      ['Your structure, your access', 'Mirror city, zone and ward, or portfolio, property and tower, and limit each user to their area.'],
      ['Every action on record', 'Audit logs that can’t be edited, and a record of every manual command.'],
      ['Room to grow', 'No software limit on sites or cameras.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, on Windows or Linux.'],
    ],
    compliance: 'MonitoringHub helps city authorities and property owners show what tenders and contracts ask for: cameras recording, alerts handled, response times met.',
  },
  faqs: [
    ['Do we need to replace our cameras or command-centre systems?', 'No. MonitoringHub connects to the cameras, recorders, alarm panels and sensors already installed, from leading brands.'],
    ['Is MonitoringHub the same as Intellve ICCC?', 'MonitoringHub is Intellve’s operational intelligence platform, built on its experience delivering Integrated Command and Control Centre (ICCC) software for smart cities. It brings surveillance, alarms and device health from any brand into one browser-based platform.'],
    ['Can one console cover a whole city or property portfolio?', 'Yes. Organise it by zone, ward, property or device, and give each team access to only its own area.'],
    ['What happens when a camera or recorder fails?', 'PulseHub flags the failure, AssetHub raises a service ticket automatically, and VaultHub keeps a backup copy of the footage.'],
    ['Can MonitoringHub run on our own servers?', 'Yes. Deploy it on-premises, in a private cloud, as SaaS or hybrid, on Windows or Linux.'],
    ['How long does it take to go live?', 'It depends on the number of sites and systems. Because MonitoringHub works with existing devices, wards or properties can be added in phases, starting with a pilot.'],
  ],
  closing: {
    title: 'Planning a Command Centre or Control Room?',
    text: 'Share your tender or scope, and we’ll map it to MonitoringHub with a compliance statement.',
  },
}
