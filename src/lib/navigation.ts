// The approved route map (docs/route-map.md). Header, footer and HTML sitemap read from here.
export type NavLink = { label: string; href: string }
export type NavGroup = { label: string; columns: { title: string; href?: string; links: NavLink[] }[] }

const hubs: NavLink[] = [
  'WatchHub',
  'AlarmHub',
  'ControlHub',
  'BroadcastHub',
  'VaultHub',
  'InsightHub',
  'PulseHub',
  'AssetHub',
].map((label) => ({ label, href: `/platform/${label.toLowerCase()}` }))

export const industries: NavLink[] = [
  ['Banking & Financial Services', 'banking-financial-services'],
  ['Manufacturing', 'manufacturing'],
  ['Energy, Oil & Utilities', 'energy-oil-utilities'],
  ['Transport & Infrastructure', 'transport-infrastructure'],
  ['Smart City & Real Estate', 'smart-city-real-estate'],
  ['Warehousing & Logistics', 'warehousing-logistics'],
  ['Data Centres & Critical Facilities', 'data-centres'],
  ['Healthcare', 'healthcare'],
  ['Education', 'education'],
  ['Hospitality & Retail', 'hospitality-retail'],
].map(([label, slug]) => ({ label, href: `/solutions/industries/${slug}` }))

export const roles: NavLink[] = [
  { label: 'Security Head', href: '/solutions/roles/security-head' },
  { label: 'CFO / COO', href: '/solutions/roles/cfo-coo' },
  { label: 'IT / Facilities Lead', href: '/solutions/roles/it-facilities-lead' },
]

export const navGroups: NavGroup[] = [
  {
    label: 'Platform',
    columns: [
      {
        title: 'Platform',
        links: [
          { label: 'MonitoringHub', href: '/platform/monitoringhub' },
          { label: 'Integrations', href: '/platform/integrations' },
          { label: 'Intellve ICCC', href: '/platform/intellve-iccc' },
        ],
      },
      { title: 'The Hubs', links: hubs },
    ],
  },
  {
    label: 'Solutions',
    columns: [
      { title: 'By Industry', href: '/solutions/industries', links: industries },
      { title: 'By Role', href: '/solutions/roles', links: roles },
    ],
  },
]

export const navLinks: NavLink[] = [
  { label: 'Resources', href: '/resources' },
  { label: 'Partners', href: '/partners' },
  { label: 'Contact Us', href: '/contact' },
]

export const legalLinks: NavLink[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Sitemap', href: '/sitemap' },
]

// Pages that exist today. Add each route as it ships; search engines only see these.
export const liveRoutes = [
  '/',
  '/platform/monitoringhub',
  '/request-a-demo',
  '/privacy-policy',
  '/terms',
  '/sitemap',
]
