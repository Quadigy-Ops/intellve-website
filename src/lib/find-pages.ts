import { aboutLinks, featuredIndustries, hubs, isLive, otherIndustries, platformLinks, roles, type NavItem } from '@/lib/navigation'

// Finds the pages closest to an address that doesn't exist, for the 404 page.

/** Other words people, and the addresses of the old website, use for a page. */
const also: Record<string, string> = {
  '/platform/monitoringhub': 'product products software',
  '/platform/integrations': 'integration compatible compatibility brands api',
  '/platform/intellve-iccc': 'command control centre center critical infrastructure mahakumbh varanasi',
  '/platform/watchhub': 'cctv camera cameras video surveillance vms live',
  '/platform/alarmhub': 'alert alerts intrusion fire fas',
  '/platform/controlhub': 'access door doors acs remote',
  '/platform/broadcasthub': 'notification notifications sms whatsapp',
  '/platform/vaulthub': 'backup storage recording footage cloud',
  '/platform/insighthub': 'analytics dashboard dashboards report reports',
  '/platform/pulsehub': 'health device devices',
  '/platform/assethub': 'maintenance warranty service',
  '/solutions/industries/banking-financial-services': 'bank banks bfsi insurance atm',
  '/solutions/industries/manufacturing': 'factory factories plant plants',
  '/solutions/industries/energy-oil-utilities': 'petroleum refinery power gas',
  '/solutions/industries/transport-infrastructure': 'airport airports railway rail metro',
  '/solutions/industries/smart-city-real-estate': 'cities building buildings',
  '/solutions/industries/data-centres': 'center centers',
  '/solutions/industries/warehousing-logistics': 'warehouse warehouses parcel',
  '/solutions/industries/healthcare': 'hospital hospitals clinic',
  '/solutions/industries/education': 'school schools campus university lighthouse',
  '/solutions/industries/hospitality-retail': 'hotel hotels shop shops store stores',
  '/partners': 'reseller oem',
  '/contact': 'career careers job jobs support help enquiry',
  '/request-a-demo': 'trial pricing price',
  '/solutions/industries': 'industries sectors',
  '/about': 'company team leadership story',
  '/solutions/roles': 'roles',
}

// The overview pages come last, so the page for one industry or role wins a tie against them.
const pages: NavItem[] = [
  ...platformLinks,
  ...hubs,
  ...featuredIndustries,
  ...otherIndustries,
  ...roles,
  aboutLinks[0],
  { label: 'Partners', href: '/partners', text: 'For OEMs, channel partners and system integrators.' },
  { label: 'Contact Us', href: '/contact', text: 'Reach the Intellve team by phone, by email or in Mumbai.' },
  { label: 'Request a Demo', href: '/request-a-demo', text: 'See MonitoringHub running on the systems you already own.' },
  { label: 'Solutions by Industry', href: '/solutions/industries', text: 'MonitoringHub, shaped around the risks of ten industries.' },
  { label: 'Solutions by Role', href: '/solutions/roles', text: 'What security, finance, operations and IT teams each get.' },
  { label: 'Privacy Policy', href: '/privacy-policy', text: 'What personal data we collect, why, and your rights over it.' },
  { label: 'Terms & Conditions', href: '/terms', text: 'The terms for using this website.' },
]

// Words that are on too many pages to point to one.
const common = new Set(['and', 'for', 'the', 'with', 'hub', 'how', 'you', 'your', 'know', 'what', 'real', 'security', 'intellve', 'solutions', 'solution', 'services'])
const words = (text = '') => text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2 && !common.has(word))

/** How many letters must change to turn `a` into `b`. Two swapped neighbours count as one. */
function distance(a: string, b: string) {
  const grid = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i ? (j ? 0 : i) : j)))
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      grid[i][j] = Math.min(grid[i - 1][j] + 1, grid[i][j - 1] + 1, grid[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) grid[i][j] = Math.min(grid[i][j], grid[i - 2][j - 2] + 1)
    }
  }
  return grid[a.length][b.length]
}

/** From 0 to 1: the same word, the start of a longer one, or a likely typing mistake. */
function likeness(a: string, b: string) {
  if (a === b) return 1
  const shorter = Math.min(a.length, b.length)
  if (shorter > 4 && (a.startsWith(b) || b.startsWith(a))) return 0.8
  const mistakes = shorter > 6 ? 2 : shorter > 4 ? 1 : 0
  return Math.abs(a.length - b.length) <= mistakes && distance(a, b) <= mistakes ? 0.7 : 0
}

/** Up to three live pages, closest first. Empty when nothing is close. */
export function findPages(path: string): NavItem[] {
  // An address can be as long as anyone likes; the first words are enough.
  const asked = [...new Set(words(path.slice(0, 200)))]
  const best = (word: string, list: string[]) => Math.max(0, ...list.map((other) => likeness(word, other)))
  const scored = pages
    .filter(({ href }) => isLive(href))
    .map((page) => {
      const [name, others] = [words(page.label), words(also[page.href])]
      return { page, score: asked.reduce((sum, word) => sum + Math.max(best(word, name), best(word, others) * 0.75), 0) }
    })
    .sort((a, b) => b.score - a.score)
  return scored.filter(({ score }) => score >= 0.5 && score >= scored[0].score / 2).slice(0, 3).map(({ page }) => page)
}
