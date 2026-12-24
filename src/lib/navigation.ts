// The approved route map (docs/route-map.md). Header, footer and HTML sitemap read from here.
export type NavLink = { label: string; href: string }
export type NavItem = NavLink & { text: string }

// One-line descriptions: docs/client-brief/content/Homepage_Website_Copy_Draft_04.docx
export const platformLinks: NavItem[] = [
  { label: 'MonitoringHub', href: '/platform/monitoringhub', text: 'Every camera, alarm and sensor, from any brand and every site, in one place.' },
  { label: 'Integrations', href: '/platform/integrations', text: '120+ integrations with the systems you already own.' },
  { label: 'Intellve ICCC', href: '/platform/intellve-iccc', text: 'Command-centre software for cities and critical infrastructure.' },
]

export const hubs: NavItem[] = [
  ['WatchHub', 'Live video, video walls and synchronised playback across every site.'],
  ['AlarmHub', 'Rule-based alerts with SOP-led response and automatic escalation.'],
  ['ControlHub', 'Arm panels, unlock doors and sound sirens remotely, with every command logged.'],
  ['BroadcastHub', 'Alerts to the right people by email, SMS or WhatsApp.'],
  ['VaultHub', 'Footage backed up away from site, so the evidence survives.'],
  ['InsightHub', 'Response, uptime and compliance dashboards for every site.'],
  ['PulseHub', 'Device health checks and offline alerts, with service tickets through AssetHub.'],
  ['AssetHub', 'Warranties, service history and maintenance in one register.'],
].map(([label, text]) => ({ label, text, href: `/platform/${label.toLowerCase()}` }))

const industryHref = (slug: string) => `/solutions/industries/${slug}`

// The client's order. Every industry list on the site follows it.
export const featuredIndustries: (NavItem & { image: string })[] = [
  ['Banking & Financial Services', 'banking-financial-services', 'banking', 'Every branch, cash machine and vault, watched centrally.'],
  ['Manufacturing', 'manufacturing', 'manufacturing', 'Every plant in view, from perimeter to production line.'],
  ['Energy, Oil & Utilities', 'energy-oil-utilities', 'energy', 'Remote sites, pipelines and plants, watched in real time.'],
  ['Transport & Infrastructure', 'transport-infrastructure', 'transport', 'Stations and networks monitored from one central view.'],
  ['Smart City & Real Estate', 'smart-city-real-estate', 'city', 'City cameras, public spaces and properties in one command centre.'],
  ['Data Centres & Critical Facilities', 'data-centres', 'data-hall', 'Access control, intrusion alarms and video joined up from day one.'],
].map(([label, slug, image, text]) => ({ label, text, href: industryHref(slug), image: `/home/${image}.webp` }))

export const otherIndustries: (NavItem & { image: string })[] = [
  ['Warehousing & Logistics', 'warehousing-logistics', 'logistics', 'Loading bays and yards watched to cut pilferage and dispatch errors.'],
  ['Healthcare', 'healthcare', 'hospital', 'Entrances, restricted zones and infant-care areas secured across campuses.'],
  ['Education', 'education', 'campus', 'Every campus on one screen, with recording checked centrally.'],
  ['Hospitality & Retail', 'hospitality-retail', 'hospitality', 'Front of house to back-of-house, with hygiene and service checks on live video.'],
].map(([label, slug, image, text]) => ({ label, text, href: industryHref(slug), image: `/home/${image}.webp` }))

export const industries: NavLink[] = [...featuredIndustries, ...otherIndustries]

export const roles: NavItem[] = [
  { label: 'Security Head', href: '/solutions/roles/security-head', text: 'Fewer consoles to watch, and every response on record.' },
  { label: 'CFO / COO', href: '/solutions/roles/cfo-coo', text: 'Leaner monitoring teams, longer equipment life and lower insurance costs.' },
  { label: 'IT / Facilities Lead', href: '/solutions/roles/it-facilities-lead', text: 'Works with what you own, with device health tracked automatically.' },
]

export const aboutLinks: NavItem[] = [
  { label: 'About Intellve', href: '/about', text: 'Who we are, what we do and our story so far.' },
  { label: 'Leadership', href: '/about#leaders', text: 'The people who lead Intellve, and their advisors.' },
]

export const navGroups: { title: string; links: NavLink[] }[] = [
  { title: 'Platform', links: platformLinks },
  { title: 'Hubs', links: hubs },
  { title: 'Industries', links: [{ label: 'Solutions by Industry', href: '/solutions/industries' }, ...industries] },
  { title: 'Roles', links: [{ label: 'Solutions by Role', href: '/solutions/roles' }, ...roles] },
  { title: 'About', links: aboutLinks },
]

export const legalLinks: NavLink[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Sitemap', href: '/sitemap' },
]

// Pages that exist today. Add each route as it ships: search engines only see these, and links to anything else stay hidden.
// When the Resources hub ships, add '/resources' and '/resources/case-studies' and its links come back across the site.
export const liveRoutes = [
  '/',
  '/platform/monitoringhub',
  ...hubs.map(({ href }) => href),
  '/platform/integrations',
  '/platform/intellve-iccc',
  '/solutions/industries',
  ...industries.map(({ href }) => href),
  '/solutions/roles',
  ...roles.map(({ href }) => href),
  '/about',
  '/partners',
  '/contact',
  '/request-a-demo',
  '/privacy-policy',
  '/terms',
  '/sitemap',
]

/** A link to a section, such as `/about#leaders`, is live when its page is. */
export const isLive = (href: string) => liveRoutes.includes(href.split('#')[0])

export const navLinks: NavLink[] = [
  { label: 'Resources', href: '/resources' },
  { label: 'Partners', href: '/partners' },
  { label: 'Contact Us', href: '/contact' },
].filter(({ href }) => isLive(href))
