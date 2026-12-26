'use client'

import { ChevronDown, CircleQuestionMark } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { control } from '@/components/site/form-fields'
import { icons } from '@/components/site/icons'
import { SelectTiles, type TileOption } from '@/components/site/select-tiles'
import { TextLink } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

const unsure = 'Not sure yet'

// Short forms of the Hub descriptions in `navigation.ts`, so nobody has to know a Hub by name.
const tiles: TileOption[] = [
  ...[
    ['WatchHub', 'Live video and playback'],
    ['AlarmHub', 'Alerts and response'],
    ['ControlHub', 'Doors, panels, sirens'],
    ['BroadcastHub', 'Email, SMS, WhatsApp'],
    ['VaultHub', 'Footage backup'],
    ['InsightHub', 'Dashboards, reports'],
    ['PulseHub', 'Device health checks'],
    ['AssetHub', 'Warranties and service'],
  ].map(([name, note]) => ({ id: name, name, note, icon: icons[name] })),
  { id: unsure, name: unsure, note: 'We’ll work it out with you when we get in touch.', icon: CircleQuestionMark, wide: true },
]

export const hubNames = tiles.filter(({ wide }) => !wide).map(({ name }) => name)

/**
 * Which Hubs to show in the demo. "Not sure yet" and the Hubs clear each other, so the answer never contradicts itself.
 * Its heading opens a part of the form, or is the size of a field's label with `inline`.
 */
export function HubPicker({ value: chosen, onChange, inline }: { value: readonly string[]; onChange: (hubs: string[]) => void; inline?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const count = chosen.includes(unsure) ? 0 : chosen.length

  const toggle = (id: string) => {
    if (chosen.includes(id)) onChange(chosen.filter((other) => other !== id))
    else onChange(id === unsure ? [unsure] : [...chosen.filter((other) => other !== unsure), id])
  }

  // The button goes away once used, so focus moves to the first tile.
  const clear = () => {
    onChange([])
    ref.current?.querySelector('input')?.focus()
  }

  return (
    <div ref={ref}>
      <h3 className={cn('font-semibold text-wrap', inline ? 'font-sans text-sm' : 'text-lg')}>
        Which Hubs interest you?<span className="font-sans text-sm font-normal text-subtle-foreground"> (optional)</span>
      </h3>
      <div className={cn('mt-0.5 flex justify-between gap-4 text-sm', inline ? 'mb-3' : 'mb-4')}>
        <p role="status" className="text-muted-foreground tabular-nums">
          {count ? `${count} of 8 chosen` : 'Choose as many as you like.'}
        </p>
        {count > 0 && (
          <TextLink onClick={clear} className="-my-3 shrink-0 py-3">
            Clear all
          </TextLink>
        )}
      </div>
      <SelectTiles label="Which Hubs interest you?" name="hubs" options={tiles} value={chosen} onToggle={toggle} />
    </div>
  )
}

/**
 * `HubPicker` behind a field that looks like a select, for a form that has to stay short. The list opens over the form, as
 * wide as its `@container`: upwards on phones, where the field sits low on the screen. Put it in the
 * left-hand cell. With `compact` its label shows only once the form is 30rem wide; the closed field says "Choose Hubs" anyway.
 */
export function HubDropdown({ value, onChange, compact, className }: { value: readonly string[]; onChange: (hubs: string[]) => void; compact?: boolean; className?: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={ref}
      onBlur={({ relatedTarget }) => {
        if (relatedTarget && !ref.current?.contains(relatedTarget)) setOpen(false)
      }}
      className={cn('relative min-w-0', className)}
    >
      <span id="hubs-label" className={cn('mb-2 block text-sm font-semibold', compact && '@max-[30rem]:sr-only')}>
        Hubs<span className="font-normal text-subtle-foreground"> (optional)</span>
      </span>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="hubs-list"
        aria-labelledby="hubs-label hubs-value"
        onClick={() => setOpen(!open)}
        className={cn(control, 'flex cursor-pointer items-center justify-between gap-2 px-4 text-left')}
      >
        <span id="hubs-value" className={cn('truncate', !value.length && 'text-base text-subtle-foreground')}>
          {value.length > 1 ? `${value.length} Hubs` : (value[0] ?? <><span className="@max-[20rem]:sr-only">Choose </span>Hubs</>)}
        </span>
        <ChevronDown aria-hidden className={cn('size-4 shrink-0 text-muted-foreground', open && 'rotate-180')} />
      </button>
      {/* Stays in the page while closed, so the ticked Hubs are sent with the form. */}
      <div
        id="hubs-list"
        hidden={!open}
        className="absolute left-0 z-20 w-[100cqw] overflow-hidden rounded-lg border border-border bg-popover max-sm:bottom-full max-sm:mb-2 sm:top-full sm:mt-2"
      >
        <div className="max-h-[min(22rem,45dvh)] overflow-y-auto overscroll-contain p-4">
          <HubPicker value={value} onChange={onChange} inline />
        </div>
      </div>
    </div>
  )
}
