import type { Metadata } from 'next'
import { Manrope, Sora } from 'next/font/google'
import React from 'react'

import { SiteFooter } from '@/components/site/footer'
import { SiteHeader } from '@/components/site/header'
import { MotionProvider } from '@/components/site/motion-provider'
import { PrimaryCta } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

import './globals.css'

const sora = Sora({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-sora' })
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: 'Intellve Solutions', template: '%s | Intellve' },
  description:
    'Intellve builds Unified Operational Intelligence. MonitoringHub brings cameras, alarms, access control and sensors from any brand and every site into one place.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${sora.variable} ${manrope.variable}`}>
      <body>
        <PrimaryCta href="#main" className="sr-only absolute max-sm:w-auto focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5">
          Skip to content
        </PrimaryCta>
        <noscript>
          {/* Scroll reveals start hidden; without JavaScript nothing would show them. */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  )
}
