'use client'

import { Asset, Insight, Pulses, Vault } from '@/components/hubs/schematics-record'
import { Alarm, Broadcast, Control, Watch } from '@/components/hubs/schematics-respond'
import { SchematicCard, type DrawingProps } from '@/components/site/schematic'
import type { HubSlug } from '@/content/hubs'

const drawings: Record<HubSlug, (props: DrawingProps) => React.ReactNode> = {
  watchhub: Watch,
  alarmhub: Alarm,
  controlhub: Control,
  broadcasthub: Broadcast,
  vaulthub: Vault,
  insighthub: Insight,
  pulsehub: Pulses,
  assethub: Asset,
}

/** The Hub's one job as a working drawing. It loops while on screen until paused; under reduced motion it holds one frame. */
export function HubSchematic({ hub, caption }: { hub: HubSlug; caption: string }) {
  const Drawing = drawings[hub]
  return (
    <figure>
      <SchematicCard className="pb-11 sm:p-8 sm:pb-11 xl:px-12">{(paused) => <Drawing paused={paused} />}</SchematicCard>
      <figcaption className="mt-4 text-sm text-pretty text-muted-foreground">{caption} Creative illustration.</figcaption>
    </figure>
  )
}
