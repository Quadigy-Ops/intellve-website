'use client'

import { CircleQuestionMark } from 'lucide-react'
import { useRef, useState } from 'react'

import { icons } from '@/components/site/icons'
import { SelectTiles, type TileOption } from '@/components/site/select-tiles'
import { TextLink } from '@/components/ui/intellve-ui'

const unsure = 'Not sure yet'

// Short forms of the Hub descriptions in `navigation.ts`, so nobody has to know a Hub by name.
const tiles: TileOption[] = [
  ...[
    ['WatchHub', 'Live video and playback'],
    ['AlarmHub', 'Alerts and response'],
    ['ControlHub', 'Doors, panels and sirens'],
    ['BroadcastHub', 'Email, SMS, WhatsApp'],
    ['VaultHub', 'Footage backup'],
    ['InsightHub', 'Dashboards and reports'],
    ['PulseHub', 'Device health checks'],
    ['AssetHub', 'Warranties and service'],
  ].map(([name, note]) => ({ id: name, name, note, icon: icons[name] })),
  { id: unsure, name: unsure, note: 'We’ll work it out with you when we get in touch.', icon: CircleQuestionMark, wide: true },
]

/** Which Hubs to show in the demo. "Not sure yet" and the Hubs clear each other, so the answer never contradicts itself. */
export function HubPicker() {
  const [chosen, setChosen] = useState<string[]>([])
  const ref = useRef<HTMLDivElement>(null)
  const count = chosen.includes(unsure) ? 0 : chosen.length

  const toggle = (id: string) =>
    setChosen((now) => {
      if (now.includes(id)) return now.filter((other) => other !== id)
      return id === unsure ? [unsure] : [...now.filter((other) => other !== unsure), id]
    })

  // The button goes away once used, so focus moves to the first tile.
  const clear = () => {
    setChosen([])
    ref.current?.querySelector('input')?.focus()
  }

  return (
    <div ref={ref}>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h3 className="text-lg text-wrap font-semibold">
            Which Hubs interest you?<span className="font-sans text-sm font-normal text-subtle-foreground"> (optional)</span>
          </h3>
          <p role="status" className="mt-0.5 text-sm text-muted-foreground tabular-nums">
            {count ? `${count} of 8 chosen` : 'Choose as many as you like.'}
          </p>
        </div>
        {count > 0 && (
          <TextLink onClick={clear} className="-my-3 shrink-0 py-3 text-sm">
            Clear all
          </TextLink>
        )}
      </div>
      <SelectTiles label="Which Hubs interest you?" name="hubs" options={tiles} value={chosen} onToggle={toggle} />
    </div>
  )
}
