import type { Metadata } from 'next'

import { ReceivedPage } from '@/components/site/received-page'

export const metadata: Metadata = { title: 'Thank You', robots: { index: false, follow: false } }

export default function ThankYouPage() {
  return <ReceivedPage title="Thank You.">We’ve received your request, and the right person at Intellve will get back to you soon.</ReceivedPage>
}
