import type { Metadata } from 'next'

import { LegalPage, type LegalSection } from '@/components/site/legal-page'

// Template text. Needs review by Intellve's legal adviser before launch.
export const metadata: Metadata = {
  title: 'Terms & Conditions',
  alternates: { canonical: '/terms' },
}

const sections: LegalSection[] = [
  {
    title: 'Scope',
    body: [
      'These terms apply to your use of intellve.com. They do not license MonitoringHub or any other Intellve software or service. Those are supplied only under a separate written agreement, which prevails over anything on this website.',
    ],
  },
  {
    title: 'Website content',
    body: [
      'Content is provided for general information. Features, integrations and availability depend on your equipment, configuration and agreement with us. Items marked “coming soon” are not yet available, and nothing on this website is a binding offer or warranty.',
      'Results reported for one customer describe that customer’s deployment. Your results may differ.',
    ],
  },
  {
    title: 'Intellectual property',
    body: [
      'The content, design, logos and product names on this website belong to Intellve Solutions or its licensors. Third-party names and marks belong to their owners, and their mention does not imply endorsement. You may view and share pages for your own business evaluation, but may not copy or reuse content commercially without written permission.',
    ],
  },
  {
    title: 'Acceptable use',
    body: [
      'You agree not to:',
      [
        'Use the website unlawfully or submit false information.',
        'Attempt to gain unauthorised access, probe for weaknesses or disrupt the website.',
        'Introduce malicious code, or collect content or data by automated means that burden the website.',
      ],
    ],
  },
  {
    title: 'Links to other sites',
    body: ['We are not responsible for the content or practices of websites we link to.'],
  },
  {
    title: 'Liability',
    body: [
      'The website is provided as it is. To the extent the law permits, Intellve Solutions is not liable for indirect or consequential loss arising from use of, or inability to use, the website. Nothing here limits liability that cannot be limited by law.',
    ],
  },
  {
    title: 'Governing law',
    body: [
      'These terms are governed by the laws of India. The courts at Mumbai have exclusive jurisdiction.',
    ],
  },
  {
    title: 'Changes',
    body: ['We may update these terms. The date at the top shows the latest version.'],
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="22 December 2026"
      intro="By using this website, you agree to these terms."
      sections={sections}
    />
  )
}
