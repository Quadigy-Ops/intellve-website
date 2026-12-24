'use client'

import { CircleQuestionMark } from 'lucide-react'
import { useRef } from 'react'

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
