// Who is shown, in this order, with these names and titles: the client's "Core Team: Leadership" slide, 25 December 2026.
// Bios, employers and years: https://intellve.com/about-intellve/ (read 24 December 2026), edited to the site's style.
// Shakti Leekha is not on that page. Sources, read 25 December 2026: LinkedIn, shaktileekha.com, and Allied Digital's filing with BSE of 4 November 2026 (26 years, and the fields).
// Portraits: cut-outs of 1120 x 1020, with every head one size and all eyes on one line.

export type Person = {
  slug: string
  name: string
  role: string
  /** Shown as "23+ years in electronic security". */
  years: number
  field: string
  bio: string
  linkedin: string
}

export const leaders: Person[] = [
  {
    slug: 'atul-j-agarwal',
    name: 'Atul J. Agarwal',
    role: 'Chairman',
    years: 30,
    field: 'shipping, coal, and oil and gas',
    bio: 'Atul was Managing Director of Mercator Limited, and knows how to run and scale a business globally. Today Atul mentors and invests in start-ups in transport logistics, education and IT.',
    linkedin: 'https://www.linkedin.com/in/atul-j-agarwal-19601923b/',
  },
  {
    slug: 'aayush-agarwal',
    name: 'Aayush Agarwal',
    role: 'Director & CEO',
    years: 8,
    field: 'oil and gas',
    bio: 'Aayush holds a master’s in mechanical engineering from Cornell University, and has worked across business development, marketing, strategy and project management.',
    linkedin: 'https://www.linkedin.com/in/aayush-agarwal-4241589/',
  },
  {
    slug: 'kamesh-ramamoorthy',
    name: 'Kamesh Ramamoorthy',
    role: 'Director & Mentor',
    years: 30,
    field: 'the IT industry',
    bio: 'Kamesh was President and COO of Ramco Systems, and sits on the boards of several start-ups. That brings long experience of scaling technology businesses and building global alliances.',
    linkedin: 'https://www.linkedin.com/in/kamesh-ramamoorthy-0b24371/',
  },
  {
    slug: 'sanjeev-agarwal',
    name: 'Sanjeev Aggarwal',
    role: 'Sr. VP & Business Head',
    years: 28,
    field: 'IT, IT-enabled services and telecom',
    bio: 'Sanjeev leads sales and business development, with experience in structuring large deals, solution selling and building key customer relationships.',
    linkedin: 'https://www.linkedin.com/in/sanjeev-aggarwal-6183ba7',
  },
  {
    slug: 'manoj-singh',
    name: 'Manoj Singh',
    role: 'VP Operations',
    years: 26,
    field: 'business development and operations',
    bio: 'Manoj has worked with leading brands in India and overseas, running projects, operations and strategic alliances for smart cities, critical infrastructure, banking, manufacturing, and oil and gas.',
    linkedin: 'https://www.linkedin.com/in/manoj-singh-2254aaa/',
  },
  {
    slug: 'shakti-k-leekha',
    name: 'Shakti Leekha',
    role: 'Sarathy',
    years: 26,
    field: 'life safety, energy and smart cities',
    bio: 'Shakti headed integrated building management at Bajaj Electricals, after roles at Tyco and Johnson Controls. Today Shakti runs the growth advisory firm Shakti Leekha Ventures, and has been active in the Fire and Security Association of India since 2004.',
    linkedin: 'https://www.linkedin.com/in/shaktileekha/',
  },
]
