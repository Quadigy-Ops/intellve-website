'use client'

import { Cable, Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { BrandTile } from '@/components/integrations/brand-tile'
import { categories } from '@/components/integrations/categories'
import { Button } from '@/components/ui/button'
import { useHash } from '@/lib/use-hash'
import { cn } from '@/lib/utils'

const ALL = 'All'
// Facts: the ONVIF answer in the Integrations copy, and SIA on the client's live compatibility list.
const standards = {
  id: 'standards',
  name: 'Open Standards',
  icon: Cable,
  text: 'ONVIF Profiles S, G and T and RTSP for standards-based video, SIA for alarms, and a documented REST API for your own integrations.',
  brands: ['ONVIF', 'RTSP', 'SIA', 'REST API'],
}
const groups = [...categories, standards]
const brandCount = new Set(categories.flatMap(({ brands }) => brands)).size
const PHONE_LIMIT = 6

/** Every category with its brands. Search matches a brand or a category; #access-control and friends filter to one. */
export function BrandDirectory() {
  const hash = useHash()
  const [seen, setSeen] = useState('')
  const [filter, setFilter] = useState(ALL)
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState<string[]>([])

  if (hash !== seen) {
    setSeen(hash)
    const linked = groups.find(({ id }) => id === hash)
    if (linked) {
      setFilter(linked.name)
      setQuery('')
    }
  }

  // Drops the fragment, so the same link works again later.
  const forgetLink = () => window.history.replaceState(null, '', window.location.pathname)
  const term = query.trim().toLowerCase()
  const shown = groups
    .filter(({ name }) => filter === ALL || name === filter)
    .map((group) => ({
      ...group,
      brands: group.name.toLowerCase().includes(term) ? group.brands : group.brands.filter((brand) => brand.toLowerCase().includes(term)),
    }))
    .filter(({ brands }) => brands.length > 0)
  const total = new Set(shown.flatMap(({ brands }) => brands)).size

  return (
    <div className="relative">
      {groups.map(({ id }) => (
        <span key={id} id={id} className="absolute top-0 scroll-mt-28" />
      ))}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="relative w-full shrink-0 lg:order-2 lg:w-80">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            role="searchbox"
            aria-label="Search brands and systems"
            placeholder="Search a brand or system"
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setFilter(ALL)
              forgetLink()
            }}
            className="h-12 w-full rounded-full border border-input bg-background pr-12 pl-13 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={(event) => {
                setQuery('')
                event.currentTarget.parentElement?.querySelector('input')?.focus()
              }}
              className="absolute top-0.5 right-0.5 grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground hover:text-foreground"
            >
              <X aria-hidden className="size-4" />
            </button>
          )}
        </div>
        <FilterPills
          label="Filter by system"
          options={[ALL, ...groups.map(({ name }) => name)]}
          value={filter}
          onChange={(next) => {
            setFilter(next)
            setQuery('')
            forgetLink()
          }}
        />
      </div>

      <p role="status" className="mt-6 text-sm text-subtle-foreground">
        {term || filter !== ALL ? `${total} ${total === 1 ? 'match' : 'matches'}` : `${brandCount} brands listed here, from 120+ integrations`}
      </p>

      <div className="mt-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map(({ id, name, icon: Icon, text, brands }) => {
            const all = expanded.includes(id) || term !== ''
            return (
              <motion.section
                key={id}
                layout="position"
                aria-labelledby={`${id}-name`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-x-16 gap-y-6 border-t border-border py-9 lg:grid-cols-[1fr_2.4fr]"
              >
                <div>
                  <h3 id={`${id}-name`} className="flex items-center gap-3 text-h3">
                    <Icon aria-hidden className="size-6 shrink-0 text-primary" strokeWidth={1.5} />
                    {name}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-base text-muted-foreground">{text}</p>
                </div>
                <div>
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                    {brands.map((brand, index) => (
                      <li key={brand} className={cn(!all && index >= PHONE_LIMIT && 'max-sm:hidden')}>
                        <BrandTile name={brand} className="h-full min-h-28 transition-colors duration-300 hover:border-primary/60" />
                      </li>
                    ))}
                  </ul>
                  {!all && brands.length > PHONE_LIMIT && (
                    <Button type="button" variant="quiet" size="pill" className="mt-4 w-full sm:hidden" onClick={() => setExpanded([...expanded, id])}>
                      Show all {brands.length} brands
                    </Button>
                  )}
                </div>
              </motion.section>
            )
          })}
        </AnimatePresence>
        {shown.length === 0 && (
          <div className="border-t border-border py-12">
            <p className="text-h3 font-heading">“{query.trim()}” isn’t listed here.</p>
            <p className="mt-3 max-w-[56ch] text-muted-foreground">
              It may still work. Send us the brand and model, and our engineers will assess it.
            </p>
            <Button asChild variant="cta" size="pill" className="mt-7">
              <a href="#request">Request an Integration</a>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
