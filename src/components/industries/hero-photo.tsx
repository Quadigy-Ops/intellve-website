'use client'

import { motion } from 'motion/react'
import Image from 'next/image'

import { settle } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

/** Fades into the canvas on the text side and at the bottom. Settles once; the first paint is already visible. */
export function HeroPhoto({ src, position }: { src: string; position?: string }) {
  return (
    <div className="relative h-72 overflow-hidden mask-y-from-80% max-lg:order-first sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[60%] lg:mask-t-from-100% lg:mask-b-from-45% lg:mask-l-from-45%">
      <motion.div initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={settle} className="absolute inset-0">
        <Image src={src} alt="" fill preload sizes="(min-width: 1024px) 60vw, 100vw" className={cn('object-cover', position)} />
      </motion.div>
    </div>
  )
}
