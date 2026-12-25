'use client'

import dynamic from 'next/dynamic'

// For a route that calls `notFound()`. Unknown addresses go to `src/app/global-not-found.tsx` instead.
// Next.js sends this file with every page, so the 404 page itself loads only when it is needed. That split works from a client file only.
const LostPage = dynamic(() => import('@/components/site/lost-page').then((file) => file.LostPage))

export default function NotFound() {
  return <LostPage />
}
