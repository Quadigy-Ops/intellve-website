'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { GlideItem, GlideList } from '@/components/site/glide'
import { TitleLink } from '@/components/ui/intellve-ui'
import { swap } from '@/lib/motion-presets'

export type RoleIndustry = { label: string; href: string; image: string; line: string }

/** What a role gets in each sector, with that sector's photograph beside the list. */
export function RoleIndustries({ industries }: { industries: readonly RoleIndustry[] }) {
  const [active, setActive] = useState(0)
  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <GlideList initial={industries[0].label} className="border-b border-border">
        {industries.map(({ label, href, line }, index) => (
          <GlideItem
            key={href}
            name={label}
            onActive={() => setActive(index)}
            className="border-t border-border px-4 py-5 transition-colors hover:bg-card/60 sm:px-6"
            lightClassName="rounded-md bg-card"
          >
            <h3>
              <TitleLink href={href}>{label}</TitleLink>
            </h3>
            <p className="mt-1 max-w-[60ch] text-muted-foreground">{line}</p>
          </GlideItem>
        ))}
      </GlideList>
      <div aria-hidden className="relative overflow-hidden rounded-lg max-lg:hidden">
        {industries.map(({ href, image }, index) => (
          <motion.div
            key={href}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: active === index ? 1 : 0, scale: active === index ? 1 : 1.05 }}
            transition={swap}
          >
            <Image src={image} alt="" fill sizes="40vw" className="object-cover sepia-[0.15] saturate-[1.2]" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
