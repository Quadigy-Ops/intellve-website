import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Manufacturing_Website_Copy_Draft_v2.docx, unaltered except the `why` list (see `why` in index.ts).
export const manufacturing: IndustryPage = {
  name: 'Manufacturing',
  description: 'Check every plant, act on alarms and report from anywhere. Intellve MonitoringHub brings each plant’s cameras, alarms and sensors into one view.',
  hero: {
    title: 'See Every Plant Without Leaving Your Desk.',
    text: 'Quality, safety and security teams can check every plant, act on alarms and report from anywhere. Intellve MonitoringHub, the Unified Operational Intelligence platform, brings each plant’s cameras, alarms and sensors into one browser-based view.',
    proof: ['16 plants on one platform', '120+ integrations', 'No rip-and-replace'],
    image: '/industries/manufacturing.webp',
    detail: { src: '/home/manufacturing.webp', position: 'object-[50%_55%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'Every plant runs a different system.',
        text: 'Each site has its own CCTV brand and recorder, so no one sees the whole picture.',
        answers: [7, 2],
      },
      {
        title: 'Is the line running to standard?',
        text: 'Checking quality means someone has to travel to the plant.',
        answers: [0],
      },
      {
        title: 'Who’s not wearing a helmet?',
        text: 'Safety rules are hard to enforce across every shift and site.',
        answers: [1, 4],
      },
      {
        title: 'Where did that load go?',
        text: 'Material goes missing at loading bays and weighbridges, with no footage to settle it.',
        answers: [3],
      },
      {
        title: 'We found out the camera was dead.',
        text: 'Failed cameras and recorders go unnoticed until someone needs the footage.',
        answers: [5],
      },
      {
        title: 'Travel, guards and replacements add up.',
        text: 'Audit trips, guards on every gate and equipment replaced instead of repaired.',
        answers: [6],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Manufacturers.',
    text: 'MonitoringHub sits above the cameras, recorders, alarm panels and sensors in every plant and brings them together, organised by region, plant, zone and device.',
    steps: [
      ['Connect', 'Link each plant’s existing equipment, whatever the brand. No new hardware.'],
      ['Respond', 'Each alert arrives with live video and the standard operating procedure (SOP) to follow, and escalates if no one acts.'],
      ['Prove', 'Every alert, command and closure is logged, ready for safety, quality and compliance audits.'],
    ],
    roles: [
      ['Plant / Safety Head', 'Check lines and loading at any plant without travelling, and act on safety alerts as they happen.'],
      ['Security Head', 'Every gate and perimeter in one view, every response on record.'],
      ['CFO / COO', 'Fewer audit trips and guard costs, and evidence when material goes missing.'],
      ['IT / Facilities', 'Keep your equipment, and service devices before they fail.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Check quality remotely',
        text: 'Watch production lines and vehicle inspections live, on screen or a video wall.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Act on safety breaches',
        text: 'Helmet, PPE and restricted-zone alerts from connected video analytics, each with the steps to follow.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Handle alarms by SOP',
        text: 'Fire, intrusion and access alarms, with rules that filter out routine events.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Guard loading bays and weighbridges',
        text: 'Watch loading and weighing live, and keep the footage for disputes.',
        hubs: ['WatchHub', 'VaultHub'],
      },
      {
        title: 'Act fast in an emergency',
        text: 'Sound hooters and sirens or release doors remotely on supported devices. Every command is logged.',
        hubs: ['ControlHub'],
      },
      {
        title: 'Catch device failures early',
        text: 'An offline camera or recorder raises a service ticket automatically.',
        hubs: ['PulseHub', 'AssetHub'],
      },
      {
        title: 'Service it, don’t replace it',
        text: 'Warranty and service history for every device, across all your sites.',
        hubs: ['AssetHub'],
      },
      {
        title: 'Compare plants on one dashboard',
        text: 'Uptime, response times and compliance, from region down to plant.',
        hubs: ['InsightHub'],
      },
    ],
    start: 'Start with WatchHub, AlarmHub and PulseHub, and add more Hubs as you grow, including BroadcastHub for alerts by email, SMS or WhatsApp.',
  },
  estates: {
    ids: ['campuses'],
    captions: {
      campuses: ['Gates and perimeter', 'Production lines', 'Loading bays', 'Weighbridges', 'Restricted zone', 'Intrusion alarm'],
    },
  },
  story: {
    title: 'How Bisleri Runs 16 Plants on MonitoringHub.',
    text: ['Bisleri’s plants ran different CCTV systems, so quality and operations teams had no shared view. MonitoringHub brought 400 cameras into one operations dashboard, with continuous device health monitoring. Quality checks now happen without site visits.', 'At ITC, Intellve’s command-centre software enforces helmet and PPE rules, flags weighbridge and loading anomalies, and automates vehicle inspections across plants.'],
    stats: [
      ['400 cameras', 'In one operations dashboard'],
      ['1 platform', 'In place of separate plant systems'],
      ['Remote', 'Quality checks from head office'],
      ['Every device', 'Health monitored continuously'],
    ],
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, so plants running different brands come onto one platform.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand, including Hikvision, CP Plus, Dahua and Uniview.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview'],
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
        title: 'Sensors and plant systems',
        text: 'IoT sensors and plant equipment, connected through remote terminal units such as RAX.',
        brands: ['RAX'],
      },
    ],
  },
  why: {
    title: 'Proven Across Plants and Sites.',
    text: 'Trusted by Vedanta, ITC and 70+ enterprises.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Data kept separate', 'Restrict cameras and plants by user, region or business unit.'],
      ['Every action on record', 'Audit logs that can’t be edited, and a record of every manual command.'],
      ['Room to grow', 'No software limit on sites or cameras.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, on Windows or Linux.'],
    ],
    compliance: 'MonitoringHub helps plants show what safety and quality audits ask for: cameras recording, alarms handled, actions logged.',
  },
  faqs: [
    ['Do we need to replace the cameras in our plants?', 'No. MonitoringHub connects to the cameras, recorders, alarm panels and sensors already installed, even when each plant uses a different brand.'],
    ['Can MonitoringHub catch PPE and safety violations?', 'MonitoringHub receives alerts from connected video analytics, such as helmet or restricted-zone alerts, and routes each one to an operator with the steps to follow.'],
    ['Can quality teams check plants remotely?', 'Yes. Live view and synchronised playback let teams review lines, inspections and loading from anywhere, without a site visit.'],
    ['Can each plant see only its own cameras?', 'Yes. Access can be limited by plant, region or business unit, while head office sees every site.'],
    ['Can MonitoringHub run on our own servers?', 'Yes. Deploy it on-premises, in a private cloud, as SaaS or hybrid, on Windows or Linux.'],
    ['How long does it take to bring our plants on board?', 'It depends on the number of plants and the equipment installed. Because MonitoringHub works with existing devices, plants can be added in phases, starting with a pilot.'],
  ],
  closing: {
    title: 'Running More Than One Plant?',
    text: 'Tell us how many plants you run. We’ll show you how MonitoringHub brings them together.',
  },
}
