import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  // Serves `src/app/global-not-found.tsx` for unknown addresses. The site and /admin have separate root layouts, so neither can.
  experimental: { globalNotFound: true },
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
  async redirects() {
    return [
      { source: '/monitoringhub', destination: '/platform/monitoringhub', statusCode: 301 },
      { source: '/about-intellve', destination: '/about', statusCode: 301 },
      // Platform is a menu, not a page.
      { source: '/platform', destination: '/platform/monitoringhub', permanent: false },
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
