import Image from 'next/image'

import { Reveal } from '@/components/home/reveal'
import { ActionLinkCta } from '@/components/ui/intellve-ui'
import { rolePages, type RoleSlug } from '@/content/roles'
import { captions } from '@/content/roles/captions'
import { photos } from '@/content/roles/photos'
import { cn } from '@/lib/utils'

const cards: { slug: RoleSlug; source: string; hubs: readonly string[] }[] = [
  { slug: 'security-head', source: 'at one financial network', hubs: ['WatchHub', 'AlarmHub', 'VaultHub', 'ControlHub'] },
  { slug: 'cfo-coo', source: 'at one 3,500-branch network', hubs: ['AssetHub', 'VaultHub', 'InsightHub', 'PulseHub'] },
  { slug: 'it-facilities-lead', source: 'across 16 Bisleri plants', hubs: ['PulseHub', 'VaultHub', 'AssetHub', 'ControlHub'] },
]

/** The three role pages. Titles and questions come from the role drafts; Hubs from the overview draft. */
export function RoleCards() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {cards.map(({ slug, source, hubs }, index) => {
        const { name, hero, challenges } = rolePages[slug]
        const { figure, label } = captions[slug]
        const { src, position } = photos[slug]
        return (
          <li key={slug} className="flex">
            <Reveal
              order={index}
              className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-border bg-card card-link md:max-lg:grid md:max-lg:grid-cols-[1fr_1.5fr]"
            >
              <div className="h-64 overflow-hidden mask-b-from-55% lg:h-72 md:max-lg:h-full md:max-lg:mask-b-from-100% md:max-lg:mask-r-from-60%">
                <Image
                  src={src}
                  alt=""
                  width={1024}
                  height={798}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 40vw, 100vw"
                  className={cn('size-full object-cover transition-transform duration-700 ease-out group-focus-within:scale-105 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none', position)}
                />
              </div>
              <div className="flex flex-1 flex-col p-7 pt-3 md:max-lg:pt-7">
                <h3 className="font-heading text-lg leading-snug font-semibold text-primary">{name}</h3>
                <p className="mt-2 font-heading text-[1.625rem] leading-tight font-semibold tracking-tight text-balance lg:min-h-[3lh] xl:min-h-[2lh]">{hero.title}</p>
                <ul className="mt-5 border-t border-border pt-4 text-base text-muted-foreground">
                  {challenges.items.slice(0, 3).map(({ title }) => (
                    <li key={title} className="py-1">{title}</li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-border pt-5">
                  <span className="block font-heading text-3xl leading-none font-bold tracking-tight">{figure}</span>
                  <span className="mt-2.5 block text-base text-muted-foreground lg:min-h-[2lh]">{label}, {source}</span>
                </p>
                <p className="mt-5 mb-6 text-sm text-subtle-foreground">Powered by {hubs.slice(0, -1).join(', ')} and {hubs.at(-1)}</p>
                <p className="mt-auto">
                  <ActionLinkCta href={`/solutions/roles/${slug}`} stretched>
                    Explore {name}
                  </ActionLinkCta>
                </p>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}
