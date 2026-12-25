// Copy: https://intellve.com/about-intellve/ (read 24 December 2026), edited to the site's style. Names, titles, employers and years are as published there.
// Portraits: cut-outs with every head one size and all eyes on one line. Leaders are 1120 x 1020, advisors 1000 x 1020.
// Rajeev Chaudhari and Santosh Pillai still have their older, smaller pictures until the client sends new ones.
// Shakti K. Leekha is not on that page. Sources, read 25 December 2026: LinkedIn, shaktileekha.com, and Allied Digital's filing with BSE of 4 November 2026 (26 years, and the fields).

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
    slug: 'aayush-agarwal',
    name: 'Aayush Agarwal',
    role: 'Director & CEO',
    years: 8,
    field: 'oil and gas',
    bio: 'Aayush holds a master’s in mechanical engineering from Cornell University, and has worked across business development, marketing, strategy and project management.',
    linkedin: 'https://www.linkedin.com/in/aayush-agarwal-4241589/',
  },
  {
    slug: 'santosh-pillai',
    name: 'Santosh Pillai',
    role: 'Director & CTO',
    years: 23,
    field: 'electronic security',
    bio: 'Santosh develops security products and takes them to market. Before Intellve, that meant several roles at Zicom, then Schneider Electric as Director of Security Product Technology.',
    linkedin: 'https://www.linkedin.com/in/santosh-pillai-59a784107/',
  },
  {
    slug: 'sanjeev-agarwal',
    name: 'Sanjeev Agarwal',
    role: 'Sr. VP & Business Head',
    years: 28,
    field: 'IT, IT-enabled services and telecom',
    bio: 'Sanjeev leads sales and business development, with experience in structuring large deals, solution selling and building key customer relationships.',
    linkedin: 'https://www.linkedin.com/in/sanjeev-aggarwal-6183ba7',
  },
  {
    slug: 'yogesh-mahajan',
    name: 'Yogesh Mahajan',
    role: 'VP Product Development',
    years: 18,
    field: 'IT and software development',
    bio: 'Yogesh is an electronics and telecommunications engineer from GCOE, NMU, who knows the product development life cycle end to end and works across Microsoft, Java and mobile technologies.',
    linkedin: 'https://www.linkedin.com/in/yogesh-mahajan-697143240/',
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
    slug: 'santosh-lamani',
    name: 'Santosh Lamani',
    role: 'AVP Data Architect & DevOps Engineer',
    years: 17,
    field: 'software solution design',
    bio: 'Santosh turns customer requirements into product concepts, designs and architecture, and brings new data science technology into what Intellve builds.',
    linkedin: 'https://www.linkedin.com/in/santosh-lamani-959b12a8/',
  },
  {
    slug: 'rajeev-chaudhari',
    name: 'Rajeev Chaudhari',
    role: 'VP Channel Sales',
    years: 26,
    field: 'IT and telecom hardware',
    bio: 'Rajeev has run sales, distribution and channel management across India and the SAARC region, with responsibility for profit and loss.',
    linkedin: 'https://www.linkedin.com/in/rajeev-chaudhari-14349a5/',
  },
]

export const advisors: Person[] = [
  {
    slug: 'atul-j-agarwal',
    name: 'Atul J Agarwal',
    role: 'Director',
    years: 30,
    field: 'shipping, coal, and oil and gas',
    bio: 'Atul was Managing Director of Mercator Limited, and knows how to run and scale a business globally. Today Atul mentors and invests in start-ups in transport logistics, education and IT.',
    linkedin: 'https://www.linkedin.com/in/atul-j-agarwal-19601923b/',
  },
  {
    slug: 'kamesh-ramamoorthy',
    name: 'Kamesh Ramamoorthy',
    role: 'Director',
    years: 30,
    field: 'the IT industry',
    bio: 'Kamesh was President and COO of Ramco Systems, and sits on the boards of several start-ups. That brings long experience of scaling technology businesses and building global alliances.',
    linkedin: 'https://www.linkedin.com/in/kamesh-ramamoorthy-0b24371/',
  },
  {
    slug: 'shakti-k-leekha',
    name: 'Shakti K. Leekha',
    role: 'Advisor',
    years: 26,
    field: 'life safety, energy and smart cities',
    bio: 'Shakti headed integrated building management at Bajaj Electricals, after roles at Tyco and Johnson Controls. Today Shakti runs the growth advisory firm Shakti Leekha Ventures, and has been active in the Fire and Security Association of India since 2004.',
    linkedin: 'https://www.linkedin.com/in/shaktileekha/',
  },
]
