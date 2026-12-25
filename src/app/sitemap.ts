import type { MetadataRoute } from 'next'

import { liveRoutes } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  return liveRoutes.map((route) => ({ url: new URL(route, siteConfig.url).href }))
}
