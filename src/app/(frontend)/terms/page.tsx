import type { Metadata } from 'next'

import { LegalPage, type LegalSection } from '@/components/site/legal-page'
import { TextLink } from '@/components/ui/intellve-ui'

// Drafted for a website that sells nothing online. Needs review by Intellve's legal adviser before launch.
export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'The terms for using intellve.com: what you can do with its content, what it does and doesn’t promise, and the law that applies.',
  alternates: { canonical: '/terms' },
}

const sections: LegalSection[] = [
  {
    title: 'Who these terms are between',
    body: (
      <>
        <p>
          These terms are between you and Intellve Solutions Pvt. Ltd. (“Intellve”, “we” or “us”), which runs intellve.com. This website is for business users aged 18 or
          over.
        </p>
        <p>If you use the website for an organisation, you confirm that you can accept these terms on its behalf.</p>
      </>
    ),
  },
  {
    title: 'What they cover',
    body: (
      <>
        <p>
          These terms cover this website only. They do not give you a licence to MonitoringHub or any other Intellve software or service, including demos and free trials.
          We supply those under separate written agreements. If one of those agreements conflicts with these terms, the agreement applies.
        </p>
        <p>Asking for a demo or a proposal does not commit you to buy, or us to supply.</p>
      </>
    ),
  },
  {
    title: 'Information on this website',
    body: (
      <>
        <p>
          We try to keep this website accurate and up to date, but its content is for general information. It is not an offer, a warranty or part of any contract. In
          particular:
        </p>
        <ul>
          <li>
            <strong>Features and integrations</strong> depend on your equipment, its configuration and your agreement with us.
          </li>
          <li>
            <strong>Items marked “coming soon”</strong> are not yet available, and our plans for them may change.
          </li>
          <li>
            <strong>Images and diagrams</strong> are illustrations and may differ from the product.
          </li>
          <li>
            <strong>Customer results</strong> describe that customer’s own deployment. Yours may differ.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Compliance information',
    body: (
      <p>
        Where we mention laws, standards or audits, such as the Digital Personal Data Protection Act, 2023, we describe how our products can support your own compliance
        work. This is not legal advice, and using our products does not by itself make you compliant. You remain responsible for how you use cameras, footage and personal
        data.
      </p>
    ),
  },
  {
    title: 'Intellectual property',
    body: (
      <>
        <p>
          The text, design, images, software, logos and product names on this website belong to Intellve or its licensors. You may view, download, print and share its pages
          and brochures to evaluate our products for your organisation. Please keep any notices on them. You need our written permission to change them or use them for
          anything else.
        </p>
        <p>
          Other companies’ names, logos and certification marks belong to their owners. We show equipment brands to explain what our products work with. This does not mean
          those companies endorse us.
        </p>
      </>
    ),
  },
  {
    title: 'Using this website fairly',
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Use the website unlawfully, send false information or pretend to be someone else.</li>
          <li>Try to get into any part of it without permission, test its security without our written consent, or disrupt it.</li>
          <li>Introduce viruses or other harmful code.</li>
          <li>Collect its content or data by automated means that burden the website or break these terms. Search engines may index it.</li>
        </ul>
        <p>If you notice a security weakness, please email us so that we can fix it.</p>
      </>
    ),
  },
  {
    title: 'What you send us',
    body: (
      <>
        <p>
          Please make sure that what you send us is accurate and that you have the right to share it. Do not send confidential information through this website. If we need
          it, we can sign a confidentiality agreement first.
        </p>
        <p>If you suggest an improvement to our products or website, we may use it without paying you or owing you anything for it.</p>
        <p>
          Our <TextLink href="/privacy-policy">Privacy Policy</TextLink> explains how we handle personal data.
        </p>
      </>
    ),
  },
  {
    title: 'Other websites and content',
    body: (
      <p>
        This website links to services run by others, such as Google Maps and LinkedIn, and plays a film hosted by YouTube. Their own terms apply. We do not control them
        and are not responsible for their content or practices.
      </p>
    ),
  },
  {
    title: 'Availability',
    body: (
      <p>
        We may change, suspend or withdraw any part of this website at any time. We do not promise that it will always be available, or free of errors or harmful code. We
        may block anyone who breaks these terms.
      </p>
    ),
  },
  {
    title: 'Our liability',
    body: (
      <>
        <p>
          This website is provided “as is”. As far as the law allows, Intellve gives no warranties about it and is not liable for indirect or consequential loss, or for
          loss of profit, business or data, that comes from using it, relying on it or being unable to use it.
        </p>
        <p>
          Nothing in these terms limits liability that the law does not allow us to limit. Our liability for products and services is set out in the agreement we supply
          them under.
        </p>
      </>
    ),
  },
  {
    title: 'Your responsibility',
    body: <p>If you break these terms or the law while using this website and someone makes a claim against us because of it, you agree to cover our reasonable losses and costs.</p>,
  },
  {
    title: 'Governing law',
    body: <p>These terms are governed by the laws of India. The courts at Mumbai have exclusive jurisdiction over any dispute about them.</p>,
  },
  {
    title: 'General',
    body: (
      <p>
        If a court finds any part of these terms invalid, the rest still applies. If we do not enforce a term straight away, we can still enforce it later. These terms are
        the whole agreement between you and us about using this website.
      </p>
    ),
  },
  {
    title: 'Changes to these terms',
    body: <p>We may update these terms. The date at the top shows the latest version, which applies from the day it is published here.</p>,
  },
]

const contact: LegalSection = {
  title: 'Contact us',
  body: <p>Write to us with any question about these terms.</p>,
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="24 December 2026"
      intro="These terms apply whenever you use intellve.com. By using the website, you agree to them. If you do not agree, please do not use it."
      sections={sections}
      contact={contact}
    />
  )
}
