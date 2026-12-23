import type { HubPage } from '.'

// Copy: docs/client-brief/content/WatchHub_Website_Copy_Draft.docx.
export const watchHub: HubPage = {
  name: 'WatchHub',
  description: 'Every camera you own on one screen, live or on playback, in your browser. WatchHub is the live-video Hub of Intellve MonitoringHub.',
  hero: {
    title: 'Every Camera, Every Site. One Screen.',
    text: 'WatchHub puts every camera you own on one screen, live or on playback, in your browser. It’s the live-video Hub of Intellve MonitoringHub, the Unified Operational Intelligence platform for every site you run.',
    proof: ['Up to 49 cameras per mosaic', 'Synchronised playback', 'Any camera brand'],
    schematic: 'Cameras of any brand join one mosaic, then up to four replay in sync.',
  },
  challenges: [
    ['Which app shows this site?', 'Each site’s cameras sit behind a different recorder and different software.'],
    ['Can I see it live, now?', 'Opening a remote camera means separate logins, plugins and waiting.'],
    ['What happened, from every angle?', 'Investigators match timestamps across separate recordings by hand.'],
    ['Is that camera pointing the right way?', 'Blurred, blocked or moved cameras are found only when the footage is needed.'],
    ['Who should see which cameras?', 'Operators either see everything or juggle separate accounts for each site.'],
    ['Why so many site visits?', 'Engineers travel to check camera views that could be checked remotely.'],
  ],
  compare: {
    scene: { from: ['camera', 'camera', 'recorder', 'perimeter'], before: ['Its own recorder app', 'Another vendor’s software', 'A separate login', 'An engineer’s visit'], after: ['One', 'screen'] },
    answers: [
      [0, 'Every camera, from any brand, in one browser-based console.'],
      [1, 'Live in Chrome, Edge or Firefox, with no plugins.'],
      [2, 'Up to four cameras replay in sync.'],
      [3, 'On-demand checks give every camera a health score.'],
      [4, 'Each user sees only the cameras and zones they cover.'],
    ],
  },
  capabilities: {
    title: 'What You Can Do With WatchHub.',
    items: [
      { stage: 'Monitors', art: 'mosaic', title: 'Build any mosaic', text: 'Grids from 1×1 up to 7×7 or a custom layout, rearranged by drag and drop.' },
      { stage: 'Monitors', title: 'Run the video wall', text: 'A dedicated full-screen display for control-room monitors and walls.', sample: ['Wall 2, control room', '16 cameras'] },
      { stage: 'Monitors', title: 'Steer PTZ cameras', text: 'Pan, tilt and zoom on screen, with presets and dewarping for fisheye cameras.', sample: ['Gate camera, preset 3', 'In position'] },
      { stage: 'Automates', title: 'Check camera quality', text: 'On-demand checks give every camera a health score, and a ticket can be raised in one step.', sample: ['Camera 12, car park', 'Blurred'] },
      { stage: 'Automates', title: 'Replay in sync', text: 'Up to four cameras, time-locked in a 2×2 grid, to see an incident from every angle.', sample: ['Cameras 4, 7, 9, 12', '02:14:03'] },
      { stage: 'Resolves', title: 'Go back in time', text: 'Scrub any camera’s recording on a timeline, or switch one mosaic tile to playback while the rest stay live.', sample: ['Loading bay 2, playback', '02:14:03'] },
      { stage: 'Resolves', title: 'Talk through the camera', text: 'Two-way audio to the site, on supported devices.', sample: ['Rear entrance speaker', 'On air'] },
      { stage: 'Resolves', title: 'Save the evidence', text: 'Snapshots and clips of up to five minutes, from any camera or mosaic tile.', sample: ['Loading bay 2, clip', '2 min 10 s'] },
    ],
  },
  how: {
    title: 'How WatchHub Works in MonitoringHub.',
    text: 'WatchHub brings every camera, from any brand, into MonitoringHub’s browser-based console, organised by region, site and zone.',
    steps: [
      ['Connect', 'Add cameras and recorders through open standards or manufacturer toolkits, in bulk. No new hardware.'],
      ['Watch', 'Stream live in your browser with no plugins, so an alarm can be checked on video before anyone is sent.'],
      ['Review', 'Replay an incident from up to four cameras in sync, and export the clip as evidence.'],
    ],
    roles: [
      ['Security Head', 'Every site in view, from one screen.'],
      ['CFO / COO', 'Fewer site visits and patrols just to check a camera.'],
      ['IT / Facilities', 'Any camera brand, no plugins and no new hardware.'],
    ],
  },
  companions: [
    ['AlarmHub', 'Shows the snapshot and clip with every alert.'],
    ['VaultHub', 'Keeps footage when recorders fail.'],
    ['PulseHub', 'Flags cameras that go offline.'],
  ],
  industries: ['manufacturing', 'transport-infrastructure', 'smart-city-real-estate', 'education'],
  story: {
    title: 'How Bisleri Sees 16 Plants on MonitoringHub.',
    text: 'Bisleri’s plants ran different camera systems, so teams had no shared view. MonitoringHub brought 400 cameras into one dashboard, so quality assurance no longer needs a site visit.',
    stats: [
      ['400', 'Cameras from different systems'],
      ['16', 'Plants on one platform'],
      ['1 dashboard', 'Every plant in one view'],
      ['Remote QA', 'Quality assurance without site visits'],
    ],
    note: 'Intellve also monitors a 75,000-camera railway network centrally.',
  },
  compatibility: {
    title: 'Keep Your Cameras. Keep Your Recorders.',
    text: 'WatchHub draws on MonitoringHub’s 120+ integrations, so every camera you own stays in service.',
    items: [
      { title: 'Cameras and recorders', text: 'Any brand through ONVIF Profiles S, G and T or RTSP, including Hikvision, CP Plus, Dahua and Uniview.', brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview'] },
      { title: 'Video management software', text: 'Luxriot, with live view, playback and camera control.', brands: ['Luxriot'] },
      { title: 'In your browser', text: 'H.264 and H.265 video in Chrome, Edge or Firefox, with no plugins.', brands: [] },
    ],
    cta: 'See Camera Integrations',
  },
  why: {
    title: 'Built for Your Control Room.',
    text: 'Trusted by 70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.',
    items: [
      ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
      ['Open by design', 'Open standards and a documented REST API that connects your own tools to MonitoringHub’s data and events.'],
      ['Cameras by user', 'Device access groups restrict cameras and zones by user, region or business unit.'],
      ['Every action on record', 'Audit logs that can’t be edited, for every user and command.'],
      ['Secure access', 'Signed session tokens, encrypted credentials, one session per user and account lockout.'],
      ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, with mobile access.'],
    ],
    compliance: 'With WatchHub, MonitoringHub helps you show that cameras are live, checked and kept fit for monitoring at every site.',
  },
  faqs: [
    ['Do we need to replace our cameras or recorders?', 'No. WatchHub connects to the cameras and recorders you already have, from leading brands, through ONVIF, RTSP or manufacturer toolkits.'],
    ['Does WatchHub need special software?', 'No. Video streams in Chrome, Edge or Firefox with low latency, and mobile access is included.'],
    ['How many cameras can we watch at once?', 'Up to 49 in one 7×7 mosaic, with a full-screen mode for video walls. MonitoringHub has no software limit on sites or cameras.'],
    ['Can we use WatchHub on its own?', 'Yes. Each Hub is licensed separately, so you can start with WatchHub and add AlarmHub, VaultHub or PulseHub later.'],
    ['Can operators see only their own sites?', 'Yes. Device access groups limit each user to the cameras and zones they cover.'],
    ['How long does it take to bring our cameras on board?', 'It depends on your camera count and brands. Bulk import speeds it up, and sites can be added in phases.'],
  ],
  closing: {
    title: 'Ready to See Every Camera in One Place?',
    text: 'Tell us how many cameras and sites you run. We’ll show you WatchHub in MonitoringHub.',
  },
}
