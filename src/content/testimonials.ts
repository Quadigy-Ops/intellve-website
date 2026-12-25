// The client's YouTube playlist "Customer Testimonials". `quote` is word for word from the video; `about` is ours.
// Import this in Server Components only, so nobody waiting for clearance reaches the browser.
export type Testimonial = {
  /** Names the picture in public/customers. */
  slug: string
  video: string
  /** In seconds. */
  length: number
  name: string
  role?: string
  company: string
  quote?: string
  about: string
  link?: { href: string; label: string }
}

const all: (Testimonial & { cleared: boolean; /** The Hub and industry pages it also stands on. */ pages: string[] })[] = [
  {
    cleared: true,
    slug: 'lighthouse-learning',
    video: 'loohiuVOHCM',
    length: 161,
    name: 'Arshwinder Singh',
    role: 'Head of Command Centre, Safety & Security',
    company: 'Lighthouse Learning',
    // At 2:08.
    quote: 'The downtime of any particular device is very critical for us.',
    about: 'How Lighthouse Learning uses MonitoringHub to help keep children safe at its schools, and why it watches the health of every device.',
    link: { href: '/solutions/industries/education#story', label: 'Read the Lighthouse Learning Story' },
    pages: ['education', 'pulsehub'],
  },
  {
    // Waiting for the client: permission to name RailTel, both job titles, and English subtitles, because the video is mostly in Hindi.
    // Its picture goes in public/customers only once it is cleared, because anything there can be opened by address.
    // RailTel uses Intellve ICCC and had seen a demo of MonitoringHub, so never call it a MonitoringHub customer.
    cleared: false,
    slug: 'railtel',
    video: '_rkYX6ZILrg',
    length: 229,
    name: 'Siddharth Sapkal and Premanand Ilake',
    company: 'RailTel',
    about: 'How RailTel watches railway stations with Intellve ICCC, and what its team made of a MonitoringHub demo.',
    link: { href: '/platform/intellve-iccc', label: 'About Intellve ICCC' },
    pages: [],
  },
]

/** Everyone cleared to appear, in order. */
export const testimonials: Testimonial[] = all.filter(({ cleared }) => cleared).map(({ cleared: _cleared, pages: _pages, ...testimonial }) => testimonial)

export const testimonialOn = (page: string) => testimonials.find(({ slug }) => all.some((entry) => entry.slug === slug && entry.pages.includes(page)))
