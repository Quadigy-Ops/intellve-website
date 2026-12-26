import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

import { seoRedirects } from './src/seo/redirects'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // Serves `src/app/global-not-found.tsx` for unknown addresses. The site and /cms have separate root layouts, so neither can.
  // A form may carry a 5 MB resume. Vercel's own limit is lower unless it is raised: see .env.example.
  experimental: { globalNotFound: true, serverActions: { bodySizeLimit: '6mb' } },
  images: {
    localPatterns: [
      {
        pathname: '/about/**',
      },
      {
        pathname: '/api/media/file/**',
      },
      {
        pathname: '/brand/**',
      },
      {
        pathname: '/customers/**',
      },
      {
        pathname: '/home/**',
      },
      {
        pathname: '/industries/**',
      },
      {
        pathname: '/monitoringhub/**',
      },
      {
        pathname: '/partners/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      { source: '/monitoringhub', destination: '/platform/monitoringhub', statusCode: 301 },
      { source: '/monitoringhub4', destination: '/platform/monitoringhub', statusCode: 301 },
      { source: '/about-intellve', destination: '/about', statusCode: 301 },
      { source: '/contact-us', destination: '/contact', statusCode: 301 },
      { source: '/become-a-partner', destination: '/partners', statusCode: 301 },
      // Platform is a menu, not a page.
      { source: '/platform', destination: '/platform/monitoringhub', permanent: false },
      // The old website's other pages and posts: src/seo/redirect-map.json.
      ...seoRedirects,
    ]
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
