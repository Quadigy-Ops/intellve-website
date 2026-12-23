import { GlideItem, GlideList } from '@/components/site/glide'
import { TextLink, TitleLink } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

/**
 * Who to reach. Choosing a department sets the enquiry type in the form; the link beside it opens an email.
 * Nothing is lit until it is pointed at, because a lit row would look like a choice already made.
 */
export function DepartmentList() {
  return (
    <GlideList initial="" className="overflow-hidden rounded-lg border border-border bg-card">
      {siteConfig.departments.map(({ id, name, text, email }) => (
        <GlideItem key={id} name={id} className="border-t border-border px-5 py-4 first:border-t-0 sm:px-6" lightClassName="inset-0 rounded-none border-0 bg-raised">
          <div className="flex items-center justify-between gap-x-3">
            <h3>
              <TitleLink href={`#${id}`}>{name}</TitleLink>
            </h3>
            <TextLink
              tone="quiet"
              href={`mailto:${email}?subject=${encodeURIComponent(`${name} enquiry`)}`}
              aria-label={`Email ${name}`}
              className="relative z-20 inline-flex min-h-11 items-center text-sm"
            >
              Email
            </TextLink>
          </div>
          <p className="text-muted-foreground">{text}</p>
        </GlideItem>
      ))}
    </GlideList>
  )
}
