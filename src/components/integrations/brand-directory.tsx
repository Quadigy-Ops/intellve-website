'use client'

import { Cable, Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'

import { BrandTile } from '@/components/integrations/brand-tile'
import { categories } from '@/components/integrations/categories'
import { SelectTiles } from '@/components/site/select-tiles'
import { IconButton, PrimaryCta, SecondaryCta, TextLink } from '@/components/ui/intellve-ui'
import { leave, swap } from '@/lib/motion-presets'
import { useHash } from '@/lib/use-hash'
import { cn } from '@/lib/utils'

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
const names = new Intl.ListFormat('en-GB', { type: 'conjunction' })

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`
const note = (id: string, count: number) => (count ? plural(count, id === standards.id ? 'standard' : 'brand') : 'No match')

/**
 * Every category with its brands. Ticked categories and the search narrow the list together, and each tile counts what
 * the search finds in it. Search matches a brand or a category; #access-control and friends tick one.
 */
export function BrandDirectory() {
  const hash = useHash()
  const [seen, setSeen] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState<string[]>([])
  const field = useRef<HTMLInputElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  if (hash !== seen) {
    setSeen(hash)
    const linked = groups.find(({ id }) => id === hash)
    if (linked) {
      setPicked([linked.id])
      setQuery('')
    }
  }

  // Drops the fragment, so the same link works again later.
  const forgetLink = () => window.history.replaceState(null, '', window.location.pathname)
  // For a button that disappears once used: focus stays by the panel, without opening a phone's keyboard.
  const keepPlace = () => panel.current?.focus({ preventScroll: true })
  const term = query.trim().toLowerCase()
  const found = groups.map((group) => ({
    ...group,
    brands: group.name.toLowerCase().includes(term) ? group.brands : group.brands.filter((brand) => brand.toLowerCase().includes(term)),
  }))
  const matching = found.filter(({ brands }) => brands.length > 0)
  const shown = matching.filter(({ id }) => !picked.length || picked.includes(id))
  const total = new Set(shown.flatMap(({ brands }) => brands)).size
  const filtered = term !== '' || picked.length > 0

  return (
    <div className="relative">
      {groups.map(({ id }) => (
        <span key={id} id={id} className="absolute top-0 scroll-mt-28" />
      ))}
      <div ref={panel} role="search" tabIndex={-1} className="overflow-hidden outline-none rounded-lg border border-border bg-card">
        <div className="flex flex-col gap-x-8 gap-y-2 p-4 sm:p-5 lg:flex-row lg:items-center">
          <div className="relative lg:flex-1">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground" />
            <input
              ref={field}
              type="text"
              role="searchbox"
              aria-label="Search brands and systems"
              placeholder="Search a brand or system"
              autoComplete="off"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                forgetLink()
              }}
              className="h-13 w-full rounded-md border border-input bg-background pr-13 pl-13 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
            {query && (
              <IconButton
                bare
                aria-label="Clear search"
                onClick={() => {
                  setQuery('')
                  field.current?.focus()
                }}
                className="absolute top-1 right-1"
              >
                <X aria-hidden className="size-4" />
              </IconButton>
            )}
          </div>
          {/* A fixed width, so the field keeps still while the count changes. */}
          <div className="flex min-h-11 items-center justify-between gap-4 text-sm lg:w-76">
            <p role="status" className="text-muted-foreground">
              {!filtered
                ? `${brandCount} brands listed here, from 120+ integrations`
                : total
                  ? `${plural(total, 'match', 'matches')} in ${plural(shown.length, 'system')}`
                  : 'No matches'}
            </p>
            {filtered && (
              <TextLink
                onClick={() => {
                  setPicked([])
                  setQuery('')
                  forgetLink()
                  keepPlace()
                }}
                className="min-h-11 shrink-0 font-semibold"
              >
                Clear all
              </TextLink>
            )}
          </div>
        </div>
        <SelectTiles
          label="Choose one or more systems"
          options={found.map(({ id, name, icon, brands }) => ({ id, name, icon, note: note(id, brands.length), empty: !brands.length }))}
          value={picked}
          onToggle={(id) => {
            setPicked(picked.includes(id) ? picked.filter((other) => other !== id) : [...picked, id])
            forgetLink()
          }}
          className="border-t border-border"
        />
      </div>

      <div className="mt-6 [&>section:first-child]:border-t-0">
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
                exit={{ opacity: 0, transition: leave }}
                transition={swap}
                className="grid gap-x-16 gap-y-6 border-t border-border py-9 lg:grid-cols-[1fr_2.4fr]"
              >
                <div>
                  <h3 id={`${id}-name`} className="flex items-center gap-3 text-h3">
                    <Icon aria-hidden className="size-6 shrink-0 text-primary" />
                    {name}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-base text-muted-foreground">{text}</p>
                </div>
                <div>
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                    {brands.map((brand, index) => (
                      <li key={brand} className={cn(!all && index >= PHONE_LIMIT && 'max-sm:hidden')}>
                        <BrandTile name={brand} className="h-full min-h-28 card-link" />
                      </li>
                    ))}
                  </ul>
                  {!all && brands.length > PHONE_LIMIT && (
                    <SecondaryCta className="mt-4 w-full sm:hidden" onClick={() => setExpanded([...expanded, id])}>
                      Show all {brands.length} brands
                    </SecondaryCta>
                  )}
                </div>
              </motion.section>
            )
          })}
        </AnimatePresence>
        {shown.length === 0 &&
          (matching.length > 0 ? (
            <div className="py-10">
              <p className="text-h3 font-heading">
                No “{query.trim()}” in {names.format(groups.filter(({ id }) => picked.includes(id)).map(({ name }) => name))}.
              </p>
              <p className="mt-3 max-w-[56ch] text-muted-foreground">It’s listed under {names.format(matching.map(({ name }) => name))}.</p>
              <SecondaryCta
                className="mt-7"
                onClick={() => {
                  setPicked([])
                  keepPlace()
                }}
              >
                Search All Systems
              </SecondaryCta>
            </div>
          ) : (
            <div className="py-10">
              <p className="text-h3 font-heading">“{query.trim()}” isn’t listed here.</p>
              <p className="mt-3 max-w-[56ch] text-muted-foreground">
                It may still work. Send us the brand and model, and our engineers will assess it.
              </p>
              <PrimaryCta href="#request" className="mt-7">Request an Integration</PrimaryCta>
            </div>
          ))}
      </div>
    </div>
  )
}
