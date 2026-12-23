'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { GlideItem, GlideList } from '@/components/site/glide'
import { TitleLink } from '@/components/ui/intellve-ui'
import type { IndustryPage } from '@/content/industries'
import type { RoleSlug } from '@/content/roles'
import { photos } from '@/content/roles/photos'
import { swap } from '@/lib/motion-presets'

/** The role page behind a draft's own name for the job, such as "Command Centre / Security Head". */
function pageFor(role: string): RoleSlug | undefined {
  if (role.endsWith('Security Head') || role === 'Security / Safety Head') return 'security-head'
  if (role === 'CFO / COO') return 'cfo-coo'
  if (role === 'IT / Facilities') return 'it-facilities-lead'
}

/** One line for each decision-maker. Pointing at a row brings up that person's photograph; a job with no role page shows the site. */
export function RoleOutcomes({ roles, site }: { roles: IndustryPage['how']['roles']; site?: { src: string; position: string } }) {
  const [active, setActive] = useState(roles[0][0])
  return (
    <div className="mt-14 grid overflow-hidden rounded-lg border border-border bg-card lg:mt-16 lg:grid-cols-[1fr_1.7fr]">
      <div className="relative isolate flex min-h-56 items-end p-6 lg:p-8">
        {roles.map(([role]) => {
          const page = pageFor(role)
          const photo = page ? photos[page] : site
          return (
            photo && (
              <motion.div
                key={role}
                aria-hidden
                initial={false}
                animate={{ opacity: role === active ? 1 : 0 }}
                transition={swap}
                className="absolute inset-0 -z-10 mask-b-from-25% lg:mask-r-from-55% lg:mask-b-from-40%"
              >
                <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 36vw, 100vw" className={`object-cover ${photo.position}`} />
              </motion.div>
            )
          )
        })}
        <h3 className="text-h3">What it means for you</h3>
      </div>
      <GlideList initial={active} className="flex flex-col max-lg:border-t max-lg:border-border">
        {roles.map(([role, text]) => {
          const page = pageFor(role)
          return (
            <GlideItem
              key={role}
              name={role}
              onActive={() => setActive(role)}
              className="flex flex-1 flex-col justify-center border-border px-6 py-5 not-first:border-t lg:px-8"
              preview="left"
              light="row"
            >
              <h4>{page ? <TitleLink href={`/solutions/roles/${page}`}>{role}</TitleLink> : <span className="text-h3 font-heading">{role}</span>}</h4>
              <p className="mt-1 max-w-[62ch] text-pretty text-muted-foreground">{text}</p>
            </GlideItem>
          )
        })}
      </GlideList>
    </div>
  )
}
