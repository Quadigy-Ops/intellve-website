import type { HubPage } from '.'

// Copy: docs/client-brief/content/BroadcastHub_Website_Copy_Draft.docx.
export const broadcastHub: HubPage = {
  name: 'BroadcastHub',
  description: 'The right people hear about an incident the moment it happens, by email, SMS, WhatsApp or webhook. BroadcastHub is part of Intellve MonitoringHub.',
  hero: {
    title: 'Right People. Right Message. Right Away.',
    text: 'The right people hear about an incident the moment it happens, by email, SMS, WhatsApp or webhook. BroadcastHub sends those messages from Intellve MonitoringHub, the Unified Operational Intelligence platform, automatically or whenever you choose.',
    proof: ['Four channels', 'Rule-based or manual', 'Delivery tracked by channel'],
    schematic: 'One event meets a rule and goes out on every channel you chose. A failed message is retried automatically.',
  },
  challenges: [
    ['Who’s been told?', 'Phone calls and group chats leave you guessing who knows.'],
    ['Why did the manager hear last?', 'Alerts reach the control room, but not the people who must act.'],
    ['How do we tell every site at once?', 'A threat warning or a drill means hours of calls.'],
    ['Did the message arrive?', 'There’s no record of what was sent, to whom, or whether it got through.'],
    ['Why does everyone get everything?', 'Blanket messages teach people to ignore alerts.'],
    ['What does a missed message cost?', 'An alert that reaches nobody turns a small incident into a loss.'],
  ],
  compare: {
    scene: { from: ['panel', 'camera', 'door', 'branch'], before: ['Hours of phone calls', 'A group chat', 'The manager hears last', 'No record of delivery'], after: ['The right', 'people'] },
    answers: [
      [0, 'A record of who was told, how and when.'],
      [1, 'Rules message the right group when an alert is raised.'],
      [2, 'One message reaches every branch, store or campus.'],
      [3, 'Send counts and success rates for every channel.'],
      [4, 'Messages go only to the groups you choose.'],
    ],
  },
  capabilities: {
    title: 'What You Can Do With BroadcastHub.',
    items: [
      { stage: 'Monitors', title: 'Track delivery', text: 'Send counts and success rates for every channel, by date range.', sample: ['SMS, night team', 'Delivered'] },
      { stage: 'Automates', title: 'Notify by rule', text: 'Choose a trigger, a group, a channel and a template, and the message sends itself.', sample: ['Fire alarm, any site', 'WhatsApp'] },
      { stage: 'Automates', title: 'Use message templates', text: 'Templates with placeholders fill in each event’s details automatically.', sample: ['{alert} at {site}, {time}', 'Ready'] },
      { stage: 'Automates', title: 'Connect other systems', text: 'Webhooks post alerts and messages to the tools your teams already use.', sample: ['New alert', 'Posted'] },
      { stage: 'Automates', title: 'Escalate in steps', text: 'If an alert isn’t handled in time, the next message goes to the next level up.', sample: ['No reply yet', 'To site manager'] },
      { stage: 'Resolves', title: 'Send a manual broadcast', text: 'Write a message, set its urgency and send it to groups or individuals.', sample: ['Evacuate block B', 'Urgent'] },
      { stage: 'Resolves', title: 'Build distribution groups', text: 'Reusable lists for any team, site or region, used by both rules and manual messages.', sample: ['Night team, north zone', '12 people'] },
      { stage: 'Resolves', art: 'channels', title: 'Reach people where they are', text: 'Email, SMS and WhatsApp, through your own provider accounts.' },
    ],
  },
  how: {
    title: 'How BroadcastHub Works in MonitoringHub.',
    text: 'BroadcastHub turns MonitoringHub events into messages for the people who need to act, on the channels they already use.',
    steps: [
      ['Group', 'Build reusable groups, such as a site team, a region’s managers or your operations centre.'],
      ['Send', 'Messages go out automatically when a rule is met, such as a high-priority alert in one zone, or manually with the urgency you set.'],
      ['Track', 'Delivery is recorded for every channel, and failed notifications are retried automatically.'],
    ],
    roles: [
      ['Security Head', 'The right responders know at once, without phone trees.'],
      ['CFO / COO', 'Faster action on incidents, and a record of who was told and when.'],
      ['IT / Facilities', 'Your own email, SMS and WhatsApp accounts, plus webhooks to other systems.'],
    ],
  },
  companions: [
    ['AlarmHub', 'Its alerts trigger the messages.'],
    ['ControlHub', 'So teams hear what’s been done remotely.'],
    ['InsightHub', 'To report on response across sites.'],
  ],
  industries: ['healthcare', 'banking-financial-services', 'energy-oil-utilities', 'education'],
  story: {
    title: 'Where BroadcastHub Helps.',
    photo: '/home/city.webp',
    situations: [
      ['Bank branches', 'An after-hours alarm reaches the branch manager by SMS while the operator checks the video.'],
      ['Plants and refineries', 'A fire alarm alerts the site safety team and management at the same moment.'],
      ['Multi-site networks', 'One message warns every branch, store or campus about a threat or a drill.'],
      ['Operations centres', 'Webhooks open a ticket or post to a team channel the moment an alert is raised.'],
    ],
  },
  compatibility: {
    title: 'Your Channels, Your Accounts, in MonitoringHub.',
    text: 'BroadcastHub uses the channels your teams already rely on, and any of MonitoringHub’s 120+ integrations can trigger a message.',
    items: [
      { title: 'Email', text: 'Through your own mail server.', brands: [] },
      { title: 'SMS and WhatsApp', text: 'Through your own provider accounts.', brands: [] },
      { title: 'Webhooks', text: 'Alerts and messages posted to any system that accepts them, such as a ticketing or chat tool.', brands: [] },
      { title: 'Event sources', text: 'Cameras, video analytics, alarm panels, access control and sensors.', brands: [] },
    ],
    cta: 'See All Integrations',
  },
  why: {
    title: 'Built So Messages Get Through.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '20,000+ sites and 600,000+ devices monitored by Intellve.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Keeps running', 'Updates with no downtime, and automatic retries for notifications.'],
      ['Every action on record', 'Alerts, broadcasts and commands kept in audit logs that can’t be edited.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'MonitoringHub helps you show who was told about an incident, how and when.',
  },
  faqs: [
    ['Which channels does BroadcastHub use?', 'Email, SMS, WhatsApp and webhooks.'],
    ['Do we need new messaging accounts?', 'No. BroadcastHub sends through your own mail server and your own SMS and WhatsApp provider accounts.'],
    ['Can messages go out automatically?', 'Yes. MonitoringHub rules send a chosen template to a chosen group when an event occurs, such as a fire alarm at any site.'],
    ['Can we see whether a message was delivered?', 'Yes. Delivery reports show send counts and success rates for every channel.'],
    ['Can we use BroadcastHub on its own?', 'Yes. Each Hub is licensed separately. BroadcastHub pairs naturally with AlarmHub.'],
    ['How long does it take to set up?', 'Channels are connected once. Groups, templates and rules are then set up and reused across every site.'],
  ],
  closing: {
    title: 'Ready to Reach the Right People, Faster?',
    text: 'Tell us who needs to know what at your sites. We’ll show you BroadcastHub in MonitoringHub.',
  },
}
