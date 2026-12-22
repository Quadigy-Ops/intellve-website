'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { ArrowLink } from '@/components/site/cta'
import { featuredIndustries, otherIndustries } from '@/lib/navigation'
import { cn } from '@/lib/utils'

const GAP = 20 // gap-5
const ALL = 'All sectors'
const PLANTS = 'Plants and warehouses'
const NETWORKS = 'Branches, cities and transport'
const CAMPUSES = 'Campuses and facilities'

// Figures: PRODUCT.md, "Evidence on Hand", and the industry copy drafts.
const details: Record<string, { sector: string; cta: string; headline: string }> = {
  'Banking & Financial Services': { sector: NETWORKS, cta: 'See Banking', headline: '3,500+ branches on one platform' },
  Manufacturing: { sector: PLANTS, cta: 'See Manufacturing', headline: '16 plants watched centrally' },
  'Energy, Oil & Utilities': { sector: PLANTS, cta: 'See Energy & Utilities', headline: '45 city gas sites on one platform' },
  'Transport & Infrastructure': { sector: NETWORKS, cta: 'See Transport', headline: '75,000 cameras across one railway network' },
  'Smart City & Real Estate': { sector: NETWORKS, cta: 'See Smart City', headline: '1.2 million residents served in Varanasi' },
  'Warehousing & Logistics': { sector: PLANTS, cta: 'See Logistics', headline: 'Video evidence for every dispatch dispute' },
  'Data Centres & Critical Facilities': { sector: CAMPUSES, cta: 'See Data Centres', headline: 'Every event and command on record' },
  Healthcare: { sector: CAMPUSES, cta: 'See Healthcare', headline: 'Restricted-zone alerts with live video' },
  Education: { sector: CAMPUSES, cta: 'See Education', headline: '20+ campuses on one platform' },
  'Hospitality & Retail': { sector: CAMPUSES, cta: 'See Hospitality & Retail', headline: 'After-hours alerts with live video' },
}

const industries = [...featuredIndustries, ...otherIndustries]

export function IndustryExplorer() {
  const [sector, setSector] = useState(ALL)
  // First and last card in view: the arrows switch off at either end.
  const [range, setRange] = useState([0, 0])
  const track = useRef<HTMLUListElement>(null)
  const shown = industries.filter(({ label }) => sector === ALL || details[label].sector === sector)

  // The controls follow the track's real scroll position, however it was moved.
  useEffect(() => {
    const element = track.current
    if (!element) return
    // Scroll snapping follows the old first card when the list changes; start from the new first card.
    element.scrollLeft = 0
    const measure = () => {
      const card = element.querySelector('li')
      if (!card) return
      const size = card.offsetWidth + GAP
      const { scrollLeft, clientWidth, scrollWidth } = element
      const inset = parseFloat(getComputedStyle(element).paddingLeft)
      const visible = Math.max(1, Math.floor((clientWidth - inset + GAP) / size))
      const atEnd = scrollLeft + clientWidth > scrollWidth - 8
      const last = shown.length - 1
      const first = atEnd ? Math.max(0, last - visible + 1) : Math.min(last, Math.round(scrollLeft / size))
      setRange([first, Math.min(last, first + visible - 1)])
    }
    measure()
    element.addEventListener('scroll', measure, { passive: true })
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => {
      element.removeEventListener('scroll', measure)
      observer.disconnect()
    }
  }, [sector, shown.length])

  const show = (index: number) => {
    const element = track.current
    const card = element?.querySelector('li')
    if (!element || !card) return
    element.scrollTo({
      left: index * (card.offsetWidth + GAP),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  const [first, last] = range
  const arrow =
    'grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong text-foreground transition-colors hover:border-primary hover:bg-primary/15 hover:text-primary aria-disabled:pointer-events-none aria-disabled:border-border aria-disabled:text-line-strong'

  return (
    <div>
      <FilterPills
        label="Filter industries by sector"
        options={[ALL, NETWORKS, PLANTS, CAMPUSES]}
        value={sector}
        onChange={(next) => {
          setSector(next)
          track.current?.scrollTo({ left: 0 })
        }}
      />

      <motion.ul
        ref={track}
        layoutScroll
        className="relative mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto py-1 [scrollbar-width:none] track-bleed"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((industry) => {
            const { headline, cta } = details[industry.label]
            return (
              <motion.li
                key={industry.href}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
                className="flex w-[min(82vw,24.5rem)] shrink-0 snap-start"
              >
                <article className="group relative isolate flex min-h-[31rem] lights-up w-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors duration-300 hover:border-primary/50 has-focus-visible:border-primary/50">
                  <Image
                    src={industry.image}
                    alt=""
                    width={512}
                    height={512}
                    sizes="(min-width: 480px) 392px, 82vw"
                    className="absolute inset-x-0 top-0 -z-10 h-[21rem] w-full mask-x-from-85% mask-b-from-25% mask-b-to-90% object-cover opacity-85 transition duration-700 ease-out group-focus-within:scale-[1.06] group-focus-within:opacity-100 group-hover:scale-[1.06] group-hover:opacity-100 motion-reduce:scale-100! motion-reduce:transition-none"
                  />
                  <div aria-hidden className="absolute inset-0 -z-10 glow-edge" />
                  <div className="flex flex-1 flex-col bg-linear-to-t from-card from-55% to-transparent p-6 pt-52">
                    {/* Every slot reserves its full height, so all ten cards line up. */}
                    <p className="line-clamp-2 min-h-[2lh] font-heading text-xl leading-snug font-semibold sm:text-h3">{headline}</p>
                    <h3 className="mt-5 line-clamp-2 min-h-[2lh] border-t border-border pt-5 font-heading text-lg leading-snug font-semibold box-content sm:line-clamp-1 sm:min-h-[1lh]">
                      {industry.label}
                    </h3>
                    <p className="mt-2 mb-4 line-clamp-3 min-h-[3lh] text-base text-muted-foreground sm:line-clamp-2 sm:min-h-[2lh]">{industry.text}</p>
                    <p className="mt-auto">
                      <ArrowLink href={industry.href} className="after:absolute after:inset-0 after:rounded-lg">
                        {cta}
                      </ArrowLink>
                    </p>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      <div className="mt-6 flex items-center justify-between gap-4">
        <ArrowLink href="/solutions/industries">Find Your Industry</ArrowLink>
        <div className={cn('flex gap-2', first === 0 && last === shown.length - 1 && 'invisible')}>
          <button type="button" aria-label="Previous industry" aria-disabled={first === 0} onClick={() => show(first - 1)} className={arrow}>
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button type="button" aria-label="Next industry" aria-disabled={last === shown.length - 1} onClick={() => show(first + 1)} className={arrow}>
            <ArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
