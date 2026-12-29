import { CookieSettingsLink } from '@/components/site/cookie-consent'
import { LegalPage, type LegalSection } from '@/components/site/legal-page'
import { TextLink } from '@/components/ui/intellve-ui'
import { privacyUpdated } from '@/lib/enquiries'
import { pageMetadata } from '@/seo/metadata'
import { SeoJsonLd } from '@/seo/SeoJsonLd'

// Drafted from what the site does today. Needs review by Intellve's legal adviser before launch.
// Update it whenever a form, a tracker, an embed or a service provider changes.
export const metadata = pageMetadata('/privacy-policy')

const sections: LegalSection[] = [
  {
    title: 'Who we are',
    body: (
      <>
        <p>
          Intellve Solutions Pvt. Ltd. (“Intellve”, “we” or “us”) runs intellve.com and decides how the personal data described here is used. India’s Digital Personal
          Data Protection Act, 2023 (the “DPDP Act”) calls this role a data fiduciary.
        </p>
        <p>
          The DPDP Act is coming into force in stages. Until it applies in full, we also follow the Information Technology Act, 2000 and its 2011 rules on sensitive
          personal data.
        </p>
      </>
    ),
  },
  {
    title: 'What this policy covers',
    body: (
      <>
        <p>This policy covers personal data you give us through this website, by email or by phone, and the technical data recorded when you visit.</p>
        <p>
          It does not cover footage or other data in the systems we supply to customers. The next section explains that.
        </p>
      </>
    ),
  },
  {
    title: 'Footage and data in customers’ systems',
    body: (
      <>
        <p>
          Our customers use MonitoringHub to run their own cameras, alarms and access control. Each customer decides why footage and data are collected, who can see
          them and how long they are kept. The customer is the data fiduciary for them.
        </p>
        <p>
          Where we handle this data for a customer, for example when we host or support its system, we act on that customer’s instructions and under our agreement with
          it.
        </p>
        <p>If you were recorded at a site that uses MonitoringHub and have a question or request about the footage, please contact the organisation that runs the site.</p>
      </>
    ),
  },
  {
    title: 'What we collect',
    body: (
      <>
        <h3>Details you give us</h3>
        <ul>
          <li>
            <strong>Contact details:</strong> your name, email, company and, if you give it, phone number. If you apply for a job, we ask for your phone number but not your
            company.
          </li>
          <li>
            <strong>Demo and sales enquiries:</strong> your role, industry, number of sites, camera and alarm brands, and the Hubs you are interested in.
          </li>
          <li>
            <strong>Partner applications:</strong> the type of partnership and the territory you want to represent.
          </li>
          <li>
            <strong>Integration requests:</strong> the system, brand, model, firmware and number of devices.
          </li>
          <li>
            <strong>Job applications:</strong> what you tell us about yourself, and any CV or resume you send us. You can upload it as a PDF or DOCX file.
          </li>
          <li>
            <strong>Messages:</strong> anything else you write to us.
          </li>
        </ul>
        <h3>Details recorded when you visit</h3>
        <p>Our hosting provider records technical data such as your IP address, browser type, the pages you request and the time.</p>
        <p>When you send a form, we also record the time, the page it is on, the page you came from and your approximate city and country, worked out from your IP address.</p>
        <h3>What not to send</h3>
        <p>
          Our forms do not ask for sensitive personal data such as passwords, financial or health information, or biometrics. Please do not send these, or footage of
          people who can be identified.
        </p>
      </>
    ),
  },
  {
    title: 'Why we use it',
    body: (
      <>
        <ul>
          <li>To answer your enquiry, arrange a demo or prepare a proposal.</li>
          <li>To assess a partner application, integration request or job application.</li>
          <li>To support customers and partners, and manage our relationship with them.</li>
          <li>To keep the website secure and block spam.</li>
          <li>To meet our legal obligations and handle disputes.</li>
          <li>To count visits and check how fast our pages load, without cookies.</li>
          <li>If you allow it, to understand how the website is used and to measure and show our advertising.</li>
        </ul>
        <p>
          You choose to give us these details, and we use them for the purpose you gave them for. Each form asks for your consent to that purpose before you send it, and you can withdraw it at any time by emailing us. If the law where you
          live needs another legal basis, such as the EU’s General Data Protection Regulation (GDPR), we rely on our legitimate interest in answering business enquiries
          and running a secure website, on steps you ask us to take before a contract, or on a legal obligation.
        </p>
        <p>We do not sell personal data. Sending us a form does not add you to a mailing list, and this website makes no automated decisions about you.</p>
      </>
    ),
  },
  {
    title: 'Who we share it with',
    body: (
      <>
        <p>We share personal data only with:</p>
        <ul>
          <li>
            <strong>Service providers</strong> that host this website, store its data, deliver our email or help us build and run the site.
          </li>
          <li>
            <strong>Professional advisers,</strong> such as lawyers and auditors, where they need it.
          </li>
          <li>
            <strong>Courts, regulators and other authorities,</strong> where the law requires it.
          </li>
          <li>
            <strong>A buyer or successor,</strong> if all or part of our business is sold or reorganised.
          </li>
        </ul>
        <p>
          Service providers may use the data only to do their work for us. The analytics, advertising and video companies named under “Cookies, videos and links” are
          different: if you allow them, they may also use what they receive under their own policies.
        </p>
      </>
    ),
  },
  {
    title: 'Where it is stored',
    body: (
      <p>
        Some of our service providers may store or process personal data outside India. We allow this only as Indian law permits, and we remain responsible for the data.
      </p>
    ),
  },
  {
    title: 'How long we keep it',
    body: (
      <>
        <p>
          We keep your details for as long as we need them to deal with your enquiry or application and any business relationship that follows, and for any longer period
          the law requires. We then delete them or remove whatever identifies you.
        </p>
        <p>If you upload a resume with a job application, this website stores it privately and deletes it automatically after 365 days.</p>
        <p>You can ask us to delete your details sooner.</p>
      </>
    ),
  },
  {
    title: 'Cookies, videos and links',
    body: (
      <>
        <h3>Necessary: what the site needs</h3>
        <p>
          We keep your cookie choices in your browser for up to a year. Until you close the tab, we also remember which page led you to a form. Our hosting provider
          checks that forms are sent by people, not bots. These do not need your consent.
        </p>
        <h3>Counting visits without cookies</h3>
        <p>
          Cloudflare Web Analytics counts page views and measures how fast pages load, for every visitor and whatever you choose about cookies. It sends Cloudflare the page
          address, the page you came from, your browser type and loading times. Like any request, it also reveals your IP address to Cloudflare. It sets no cookies and
          stores nothing in your browser, and we see only totals, never individual visitors.
        </p>
        <h3>What we ask you about first</h3>
        <p>None of these load until you allow them. They may set cookies or use similar identifiers, and they receive your IP address and browser details.</p>
        <ul>
          <li>
            <strong>Analytics:</strong> Google Analytics, Microsoft Clarity and Hotjar show us which pages are used, and how. Clarity and Hotjar can record clicks, scrolling
            and mouse movement.
          </li>
          <li>
            <strong>Advertising:</strong> Google Ads, Meta Pixel and LinkedIn Insight Tag measure our advertising and can show our ads to people who have visited this site.
          </li>
          <li>
            <strong>Videos (YouTube):</strong> if you allow them, some films load and start as you scroll to them. If you do not, a video loads only when you press play. Either
            way YouTube, which is part of Google, then receives your IP address and browser details and may set cookies. We use its privacy-enhanced mode.
          </li>
        </ul>
        <p>We load the analytics and advertising tools through Google Tag Manager, which stays off until you allow at least one of them.</p>
        <h3>Changing your mind</h3>
        <p>
          Open <CookieSettingsLink /> here or at the foot of any page. Withdrawing is as easy as agreeing, and the site works the same without these tools. When you withdraw, we stop
          loading them and delete the cookies they set on this website. Cookies they set on their own websites can be deleted in your browser.
        </p>
        <p>
          The providers explain how they use data in their own policies: <TextLink href="https://policies.google.com/privacy">Google</TextLink>,{' '}
          <TextLink href="https://www.microsoft.com/privacy/privacystatement">Microsoft</TextLink>, <TextLink href="https://www.hotjar.com/legal/policies/privacy/">Hotjar</TextLink>,{' '}
          <TextLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare</TextLink>,{' '}
          <TextLink href="https://www.facebook.com/privacy/policy/">Meta</TextLink> and <TextLink href="https://www.linkedin.com/legal/privacy-policy">LinkedIn</TextLink>.
        </p>
        <p>Links to other websites, such as Google Maps and LinkedIn, lead to services with their own privacy policies.</p>
      </>
    ),
  },
  {
    title: 'How we protect it',
    body: (
      <>
        <p>
          We use reasonable technical and organisational safeguards. Data you send through this website travels over an encrypted connection, and the enquiries it
          stores can be opened only with a staff login. Intellve is certified to ISO 27001, the international standard for information security management.
        </p>
        <p>
          No website or storage system is completely secure. If a breach affects your personal data, we will inform you and the authorities as the law requires.
        </p>
      </>
    ),
  },
  {
    title: 'Your rights',
    body: (
      <>
        <p>Subject to the law that applies to you, you can ask us to:</p>
        <ul>
          <li>Tell you what personal data we hold about you, how we use it and who we have shared it with.</li>
          <li>Correct, complete or update it.</li>
          <li>Erase it, unless the law requires us to keep it.</li>
          <li>Stop using it, by withdrawing your consent. For cookies, use <CookieSettingsLink />. This does not affect anything we did before you withdrew it.</li>
          <li>Record someone you nominate to use your rights if you die or cannot act for yourself.</li>
        </ul>
        <p>
          If you live outside India, your local law may give you other rights, such as objecting to how we use your data or receiving a copy to take elsewhere. We will
          respect the rights that apply to you.
        </p>
        <p>To use any of these rights, email us with “Privacy” in the subject line. We may ask you to confirm who you are first.</p>
      </>
    ),
  },
  {
    title: 'Children',
    body: (
      <p>
        This website is for business users. We do not knowingly collect personal data from anyone under 18. If you think a child has sent us their details, tell us and we
        will delete them.
      </p>
    ),
  },
  {
    title: 'Changes to this policy',
    body: <p>We may update this policy when our website, our services or the law changes. The date at the top shows the latest version.</p>,
  },
]

const contact: LegalSection = {
  title: 'Questions and grievances',
  body: (
    <>
      <p>
        Write to us with any question or complaint about how we handle your personal data. We will answer a complaint within one month of receiving it. If you are not
        satisfied, you can complain to the Data Protection Board of India, as the DPDP Act provides, or to the data protection authority where you live.
      </p>
      <p>
        Our <TextLink href="/terms">Terms & Conditions</TextLink> cover your use of this website.
      </p>
    </>
  ),
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoJsonLd path="/privacy-policy" />
      <LegalPage
        title="Privacy Policy"
        updated={privacyUpdated}
        intro="This policy explains what personal data we collect through this website, why we collect it, who sees it and what you can ask us to do with it."
        sections={sections}
        contact={contact}
      />
    </>
  )
}
