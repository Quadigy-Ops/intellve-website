import { ColourIn } from '@/components/about/colour-in'
import { ActionLinkCta } from '@/components/ui/intellve-ui'
import { advisors } from '@/content/about'
import { cn } from '@/lib/utils'

/** The two advisors as bookends. Each stands behind the ledge of a panel, taller than the panel's top edge, with the words beside and below. */
export function Advisors() {
  return (
    <ul className="grid gap-x-6 gap-y-24 pt-20 lg:grid-cols-2">
      {advisors.map(({ slug, name, role, years, field, bio, linkedin }, index) => (
        <li key={slug} className="group relative flex flex-col rounded-lg border border-border bg-card transition-colors duration-300 hover:border-line-strong">
          <div className={cn('flex flex-col px-6 sm:flex-row sm:items-end sm:gap-4 lg:px-8', index === 1 && 'sm:flex-row-reverse sm:justify-between')}>
            <div className={cn('-mt-20 h-72 w-60 shrink-0 overflow-hidden max-sm:mx-auto', index === 1 ? 'sm:-mr-4' : 'sm:-ml-4')}>
              <ColourIn
                from="below"
                src={`/about/${slug}.webp`}
                alt={`Portrait of ${name}`}
                width={440}
                height={510}
                sizes="248px"
                className="h-full origin-bottom translate-y-1 scale-[0.96] transition-[scale] duration-300 ease-out group-hover:scale-100 motion-reduce:transition-none"
              />
            </div>
            <div className="max-sm:-mx-6 max-sm:border-t max-sm:border-border max-sm:px-6 max-sm:pt-6 sm:pt-8 sm:pb-7">
              <h3 className="text-h3">{name}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-normal text-pretty text-muted-foreground">
                {role}
                <span className="block">
                  {years}+ years in {field}
                </span>
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col px-6 pt-4 pb-7 sm:border-t sm:border-border sm:pt-7 lg:px-8">
            <p className="mb-6 max-w-[62ch] text-pretty">{bio}</p>
            <ActionLinkCta href={linkedin} target="_blank" rel="noopener noreferrer" className="mt-auto">
              LinkedIn<span className="sr-only"> profile of {name} (opens in a new tab)</span>
            </ActionLinkCta>
          </div>
        </li>
      ))}
    </ul>
  )
}
