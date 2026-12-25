import type { Metadata } from 'next'

import { LostPage } from '@/components/site/lost-page'

import RootLayout from './(frontend)/layout'

export const metadata: Metadata = { title: 'Page Not Found | Intellve' }

/** The 404 page for every address that isn't a page. It brings its own layout, because Next.js serves it without one. */
export default function GlobalNotFound() {
  return (
    <RootLayout>
      <LostPage />
    </RootLayout>
  )
}
