import type { Metadata } from 'next'

import { LegalPage, type LegalSection } from '@/components/site/legal-page'

// Template text. Needs review by Intellve's legal adviser before launch.
export const metadata: Metadata = {
  title: 'Privacy Policy',
  alternates: { canonical: '/privacy-policy' },
}

const sections: LegalSection[] = [
  {
    title: 'What this policy covers',
    body: [
      'This policy covers the personal data Intellve Solutions collects through intellve.com, and through enquiries you send us.',
      'It does not cover video, alarm, access or other data processed inside a customer’s MonitoringHub deployment. There the customer decides why and how the data is used, and our agreement with that customer applies. If your question is about such data, contact the organisation that operates the site.',
    ],
  },
  {
    title: 'What we collect',
    body: [
      [
        'Details you give us: name, work email, phone, company, role, industry, number of sites, equipment brands, product interests and your message.',
        'Technical data our hosting provider records when you visit, such as IP address, browser type, pages requested and time of request.',
      ],
      'Please do not send us sensitive personal data, or footage of identifiable people, through website forms.',
    ],
  },
  {
    title: 'Why we use it',
    body: [
      [
        'To respond to your enquiry and arrange a demo.',
        'To prepare proposals and manage our relationship with you.',
        'To keep the website secure and working.',
        'To meet legal obligations.',
      ],
      'We process the details you submit on the basis of your consent, given when you send them, and where the law otherwise permits, including under the Digital Personal Data Protection Act, 2023. We do not sell personal data.',
    ],
  },
  {
    title: 'Who we share it with',
    body: [
      'We share personal data only with service providers that host and run our website and business systems, with professional advisers, and with authorities where the law requires it. Some providers may store data outside India, subject to applicable law.',
    ],
  },
  {
    title: 'How long we keep it',
    body: [
      'We keep enquiry details for as long as needed to respond and to manage any business relationship that follows, and longer only where the law requires. We then delete or anonymise them.',
    ],
  },
  {
    title: 'Cookies',
    body: [
      'This website does not set advertising or analytics cookies. If that changes, we will update this policy and ask for consent where required.',
    ],
  },
  {
    title: 'Security',
    body: [
      'We use reasonable technical and organisational safeguards to protect personal data. No method of transmission or storage is completely secure.',
    ],
  },
  {
    title: 'Your rights',
    body: [
      'Subject to applicable law, you can:',
      [
        'Ask what personal data we hold about you and how we use it.',
        'Ask us to correct, complete or erase it.',
        'Withdraw your consent at any time.',
        'Nominate someone to exercise your rights if you die or are incapacitated.',
        'Raise a grievance with us, and complain to the Data Protection Board of India if it is not resolved.',
      ],
      'To use any of these rights, write to us using the details below.',
    ],
  },
  {
    title: 'Children',
    body: [
      'This website is for business users. We do not knowingly collect personal data from anyone under 18.',
    ],
  },
  {
    title: 'Changes',
    body: ['We may update this policy. The date at the top shows the latest version.'],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="22 December 2026"
      intro="This page explains what personal data we collect through this website, why, and what you can ask us to do with it."
      sections={sections}
    />
  )
}
