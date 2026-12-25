import { ColourIn } from '@/components/about/colour-in'
import { LinkedInLink } from '@/components/ui/intellve-ui'
import { advisors } from '@/content/about'
import { cn } from '@/lib/utils'

/** The advisors, each standing behind the ledge of a panel, taller than the panel's top edge. The name is beside the portrait on tablets, where every other card is mirrored, and below the ledge everywhere else. */
export function Advisors() {
  return (
    <ul className="grid gap-x-6 gap-y-24 pt-20 lg:grid-cols-3">
      {advisors.map(({ slug, name, role, years, field, bio, linkedin }, index) => (
        <li key={slug} className="group relative flex flex-col rounded-lg border border-border bg-card transition-colors duration-300 hover:border-line-strong">
          <div className={cn('flex flex-col px-6 sm:max-lg:flex-row sm:max-lg:items-end sm:max-lg:gap-4', index % 2 === 1 && 'sm:max-lg:flex-row-reverse sm:max-lg:justify-between')}>
            <div className={cn('-mt-20 aspect-50/51 h-72 shrink-0 overflow-hidden max-sm:-mx-8 max-sm:self-center lg:-mx-8 lg:self-center', index % 2 === 1 ? 'sm:max-lg:-mr-5 sm:max-lg:-ml-9' : 'sm:max-lg:-mr-9 sm:max-lg:-ml-5')}>
              <ColourIn
                from="below"
                src={`/about/${slug}.webp`}
                alt={`Portrait of ${name}`}
                width={500}
                height={510}
                sizes="283px"
                className="h-full origin-bottom translate-y-1 scale-[0.96] transition-[scale] duration-300 ease-out group-hover:scale-100 motion-reduce:transition-none"
              />
            </div>
            <div className="max-sm:-mx-6 max-sm:border-t max-sm:border-border max-sm:px-6 max-sm:pt-6 sm:max-lg:pt-8 sm:max-lg:pb-7 lg:-mx-6 lg:border-t lg:border-border lg:px-6 lg:pt-6">
              <h3 className="text-h3">{name}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-normal text-pretty text-muted-foreground">
                {role}
                <span className="block">
                  {years}+ years in {field}
                </span>
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col px-6 pt-4 pb-7 sm:max-lg:border-t sm:max-lg:border-border sm:max-lg:pt-7">
            <p className="mb-6 max-w-[62ch] text-pretty">{bio}</p>
            <LinkedInLink href={linkedin} name={name} className="mt-auto" />
          </div>
        </li>
      ))}
    </ul>
  )
}
