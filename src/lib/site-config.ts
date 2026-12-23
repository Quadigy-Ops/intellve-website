// Single source for company and contact details.
// Verified against docs/client-brief/MonitoringHub Brochure 2026.pdf.
const email = 'info@intellve.com'

export const siteConfig = {
  name: 'Intellve Solutions',
  legalName: 'Intellve Solutions Pvt. Ltd.',
  url: 'https://intellve.com',
  tagline: 'Intelligence Around You',
  email,
  phone: '+91 91360 55712',
  phoneHref: 'tel:+919136055712',
  // The company page that intellve.com links to.
  linkedin: 'https://www.linkedin.com/company/intellve/',
  address: [
    '408, Manratna Business Park Junction',
    'Off Tilak Road, Derasar Lane, Ghatkopar East',
    'Mumbai 400077, India',
  ],
  // Who picks an enquiry up. One inbox today; give a department its own `email` here when it has one.
  departments: [
    { id: 'sales', name: 'Sales', text: 'Ask about a project, your sites or which Hubs fit.', enquiryType: 'Sales enquiry', email },
    { id: 'partnerships', name: 'Partnerships', text: 'For OEMs, resellers and integrators who want to work with us.', enquiryType: 'Partnership', email },
    { id: 'support', name: 'Technical Support', text: 'For teams already running MonitoringHub or Intellve ICCC.', enquiryType: 'Existing customer', email },
  ],
  brochure: {
    href: '/downloads/MonitoringHub%20Brochure%202026.pdf',
    size: '2.7 MB',
  },
  certifications: ['ISO 9001:2015', 'ISO 27001', 'CMMI ML3', 'STQC', 'OWASP', 'RDSO'],
} as const
