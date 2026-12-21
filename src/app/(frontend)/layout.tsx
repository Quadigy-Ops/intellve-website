import type { Metadata } from 'next'
import { Manrope, Sora } from 'next/font/google'
import React from 'react'

import './globals.css'

const sora = Sora({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-sora' })
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Intellve Solutions',
  description: 'Intellve Solutions corporate website.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${sora.variable} ${manrope.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
