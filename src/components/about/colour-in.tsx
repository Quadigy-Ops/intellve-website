'use client'

import { motion, useInView } from 'motion/react'
import Image, { type ImageProps } from 'next/image'
import { useRef } from 'react'

import { enter, settle } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const shown = 'inset(0% 0% 0% 0%)'
const hidden = { left: 'inset(0% 100% 0% 0%)', below: 'inset(100% 0% 0% 0%)' }

/**
 * A photograph that rests in the site's indigo and fills with colour while it is `lit`, from the `left` or from `below`.
 * Without `lit` it fills once, when it comes into view. Both layers are one file.
 */
export function ColourIn({ from, lit, className, imageClassName, alt, ...image }: Omit<ImageProps, 'className'> & { from: keyof typeof hidden; lit?: boolean; className?: string; imageClassName?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.4 })
  const pictureClass = cn('size-full object-cover', imageClassName)
  return (
    <span ref={ref} className={cn('relative block', className)}>
      <Image {...image} alt={alt} className={cn(pictureClass, 'toned')} />
      <motion.span
        aria-hidden
        initial={false}
        animate={{ clipPath: (lit ?? seen) ? shown : hidden[from] }}
        transition={lit === undefined ? settle : enter()}
        className="absolute inset-0 block"
      >
        <Image {...image} alt="" className={pictureClass} />
      </motion.span>
    </span>
  )
}
