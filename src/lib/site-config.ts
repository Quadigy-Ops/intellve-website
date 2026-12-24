// Single source for company and contact details.
// Verified against docs/client-brief/MonitoringHub Brochure 2026.pdf.
export const siteConfig = {
  name: 'Intellve Solutions',
  legalName: 'Intellve Solutions Pvt. Ltd.',
  url: 'https://intellve.com',
  tagline: 'Intelligence Around You',
  email: 'info@intellve.com',
  phone: '+91 91360 55712',
  phoneHref: 'tel:+919136055712',
  // The company page that intellve.com links to.
  linkedin: 'https://www.linkedin.com/company/intellve/',
  address: [
    '408, Manratna Business Park Junction',
    'Off Tilak Road, Derasar Lane, Ghatkopar East',
    'Mumbai 400077, India',
  ],
  // Still to come from the client. A company website must show all three (Companies (Incorporation) Rules, 2014, rule 26).
  // Each appears on the legal pages and in the footer once filled in. Leave it empty rather than guess.
  cin: '' as string,
  registeredOffice: '' as string,
  /** The person who answers queries and grievances. */
  grievanceContact: '' as string,
  brochure: {
    href: '/downloads/MonitoringHub%20Brochure%202026.pdf',
    size: '2.7 MB',
  },
  certifications: ['ISO 9001:2015', 'ISO 27001', 'CMMI ML3', 'STQC', 'OWASP', 'RDSO'],
} as const
