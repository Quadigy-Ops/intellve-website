import { HubArt } from '@/components/home/hub-art'
import { GlideItem, GlideList } from '@/components/site/glide'
import { ActionLinkCta } from '@/components/ui/intellve-ui'
import { hubs } from '@/lib/navigation'
import { cn } from '@/lib/utils'

/** The Hubs that work beside this one, and what each adds to it. */
export function CompanionHubs({ companions }: { companions: readonly (readonly [hub: string, text: string])[] }) {
  return (
    <div className="grid gap-x-16 gap-y-8 xl:grid-cols-[1fr_2.6fr]">
      <div>
        <h2 className="text-h2 lg:text-[2.125rem]">Works With the Other Hubs.</h2>
        <ActionLinkCta href="/platform/monitoringhub#hubs" className="mt-6">
          See All Hubs
        </ActionLinkCta>
      </div>
      <GlideList initial={companions[0][0]} className={cn('grid gap-4 [--rest:var(--input)]', companions.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
        {companions.map(([name, text]) => (
          <GlideItem
            key={name}
            name={name}
            className="flex flex-col rounded-lg border border-border bg-card glow-edge p-6"
            lightClassName="border-primary bg-[radial-gradient(90%_60%_at_50%_0%,rgb(27_169_214/0.2),transparent)]"
          >
            <HubArt fine hub={name} className="-ml-4 w-36" />
            <h3 className="mt-4 text-h3">{name}</h3>
            <p className="mt-1.5 mb-5 text-base text-pretty text-muted-foreground">{text}</p>
            <p className="mt-auto">
              <ActionLinkCta href={hubs.find(({ label }) => label === name)!.href} stretched>
                Explore {name}
              </ActionLinkCta>
            </p>
          </GlideItem>
        ))}
      </GlideList>
    </div>
  )
}
