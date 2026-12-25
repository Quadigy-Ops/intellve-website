import type { Metadata } from 'next'

import { ReceivedPage } from '@/components/site/received-page'

export const metadata: Metadata = { title: 'Application Received', robots: { index: false, follow: false } }

export default function ApplicationReceivedPage() {
  return <ReceivedPage title="Application Received.">Thank you for your interest in working at Intellve. Our HR team has your application and will review it.</ReceivedPage>
}
