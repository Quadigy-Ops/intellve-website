import type { IndustryPage } from '.'

// Copy: docs/client-brief/content/Banking_Financial_Services_Website_Copy_Draft_v2.docx, unaltered except the `why` list (see `why` in index.ts).
export const banking: IndustryPage = {
  name: 'Banking & Financial Services',
  description: 'Watch every branch and ATM, act on alarms in seconds and prove it to auditors, on the equipment you already have, with Intellve MonitoringHub.',
  hero: {
    title: 'Every Branch, ATM and Vault. One Screen.',
    text: 'Watch every branch and automated teller machine (ATM), act on alarms in seconds and prove it to auditors, on the equipment you already have. Banks and non-banking financial companies (NBFCs) do it with Intellve MonitoringHub, the Unified Operational Intelligence platform.',
    proof: ['3,500+ branches on one platform', '1 hour → 60 seconds alert response', 'No rip-and-replace'],
    image: '/home/vault.webp',
    detail: { src: '/home/banking.webp', position: 'object-[50%_35%]' },
  },
  challenges: {
    title: 'Sound Familiar?',
    items: [
      {
        title: 'An alarm at 2 a.m. Who sees it?',
        text: 'Branches are empty after hours. Intrusion and ATM tampering need action in minutes.',
        answers: [2, 6],
      },
      {
        title: 'A different system in every branch.',
        text: 'Each branch has its own recorder and alarm panel, so your team juggles consoles.',
        answers: [0],
      },
      {
        title: 'The real alarm is buried.',
        text: 'Thousands of routine events a day hide the one that matters.',
        answers: [1],
      },
      {
        title: 'The footage wasn’t there.',
        text: 'A camera was down, or thieves took the recorder. Either way, the evidence is gone.',
        answers: [4, 5],
      },
      {
        title: 'Can you prove it to the auditor?',
        text: 'Regulators and insurers want proof, not paper registers.',
        answers: [7],
      },
      {
        title: 'Costs grow with every branch.',
        text: 'Guards, site visits and insurance premiums keep rising.',
        answers: [3],
      },
    ],
  },
  how: {
    title: 'How MonitoringHub Works for Banks.',
    text: 'MonitoringHub sits above the cameras, recorders and alarm panels in every branch and brings them into one browser-based console, organised by region, branch and device.',
    steps: [
      ['Connect', 'Link every branch’s existing equipment. No new hardware.'],
      ['Respond', 'Each alarm arrives with live video and the standard operating procedure (SOP) to follow. Unhandled alarms escalate automatically.'],
      ['Prove', 'Every action is logged, and supervisors can review closed alerts. Audit reports take minutes.'],
    ],
    roles: [
      ['Security Head', 'Every branch on one screen, every response on record.'],
      ['CFO / COO', 'Fewer guards and site visits, lower insurance costs.'],
      ['IT / Facilities', 'Keep your equipment, and get alerted the moment a device fails.'],
    ],
  },
  useCases: {
    title: 'What Your Team Can Do With MonitoringHub.',
    items: [
      {
        title: 'Watch any branch, live',
        text: 'Branches, ATMs and currency chests, on screen or on a video wall.',
        hubs: ['WatchHub'],
      },
      {
        title: 'Handle alarms by branch hours',
        text: 'Intrusion, panic, fire and tamper alarms, plus strong-room access after hours.',
        hubs: ['AlarmHub'],
      },
      {
        title: 'Talk down an intruder at the ATM',
        text: 'Speak through the camera or sound the siren, on supported devices.',
        hubs: ['WatchHub', 'ControlHub'],
      },
      {
        title: 'Act remotely',
        text: 'Arm or disarm panels and unlock doors from the centre. Every command is logged.',
        hubs: ['ControlHub'],
      },
      {
        title: 'Catch failures early',
        text: 'An offline camera or recorder raises a service ticket automatically.',
        hubs: ['PulseHub', 'AssetHub'],
      },
      {
        title: 'Keep the evidence safe',
        text: 'Footage is backed up away from the branch, ready when you need it.',
        hubs: ['VaultHub'],
      },
      {
        title: 'Alert the right people',
        text: 'Branch staff and managers notified by email, SMS or WhatsApp.',
        hubs: ['BroadcastHub'],
      },
      {
        title: 'See it all in one dashboard',
        text: 'Uptime, response times and compliance, from region down to branch.',
        hubs: ['InsightHub'],
      },
    ],
    start: 'Start with WatchHub, AlarmHub and PulseHub, and add more Hubs as you grow, including AssetHub for warranties and service history.',
  },
  estates: {
    ids: ['branches'],
    captions: {
      branches: ['Branches', 'ATMs', 'Currency chests', 'Strong rooms', 'Tamper alarm'],
    },
  },
  story: {
    title: 'How One NBFC Runs 3,500+ Branches on MonitoringHub.',
    text: ['Five separate security systems. 15,000+ cameras and 25,000+ sensors. Alerts missed, and response taking up to an hour. MonitoringHub brought it all onto one platform.'],
    stats: [
      ['60 seconds', 'Alert response, down from 1 hour'],
      ['200,000 → 2,000', 'Daily events filtered to actionable alerts'],
      ['40%', 'Lower insurance premiums'],
      ['~₹100 crore', 'Cost saving'],
    ],
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Panels.',
    text: 'MonitoringHub offers 120+ integrations, from the brands banks already use.',
    items: [
      {
        title: 'Cameras and recorders',
        text: 'Any brand, including Hikvision, CP Plus, Dahua and Uniview, and newer STQC-approved cameras through ONVIF, the open video standard.',
        brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview'],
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
    ],
  },
  why: {
    title: 'Built for Banks. Ready for Audit.',
    text: 'Trusted by leading banks and financial institutions, including Kotak.',
    items: [
      ['Proven at scale', '20,000+ sites monitored by Intellve across India.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Data kept separate', 'Restrict cameras and branches by user, region or business unit.'],
      ['Every action on record', 'Audit logs that can’t be edited, plus supervisor review of closed alerts.'],
      ['Secure access', 'Encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, to meet data-residency rules.'],
    ],
    compliance: 'MonitoringHub helps banks show the controls that Reserve Bank of India (RBI) and Indian Banks’ Association (IBA) security guidelines expect: cameras recording, alarms handled, footage kept. It also helps you protect footage of customers and staff under the Digital Personal Data Protection (DPDP) Act, by limiting who can see it.',
  },
  faqs: [
    ['Do we need to replace our branch cameras and panels?', 'No. MonitoringHub connects to the equipment you already have, from leading brands.'],
    ['Can one team monitor thousands of branches?', 'Yes. Alarms are shared across operators and escalate automatically if they aren’t handled in time.'],
    ['How does it cut false alarms?', 'Rules and branch schedules filter routine events, so operators see only what needs action.'],
    ['What if a recorder is stolen?', 'VaultHub keeps a copy of the footage away from the branch, so the evidence survives.'],
    ['Can our monitoring partner use it?', 'Yes. Give your monitoring partner a secure view of only the branches it covers, or run your own station. Every action is logged.'],
    ['How long does it take to bring our branches on board?', 'It depends on your branch count and the equipment installed. Because MonitoringHub works with existing devices, branches can be added in phases, starting with a pilot, without disrupting operations.'],
  ],
  closing: {
    title: 'Ready to Centralise Branch Monitoring?',
    text: 'Tell us how many branches you run. We’ll show you how MonitoringHub brings them together.',
  },
}
