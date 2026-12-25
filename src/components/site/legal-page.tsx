import { Plus } from 'lucide-react'

import { TextLink } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

/** `body` is plain `<p>`, `<ul>` and `<h3>`: the page styles them. */
export type LegalSection = { title: string; body: React.ReactNode }

const idOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function Contents({ titles, className }: { titles: string[]; className?: string }) {
  return (
    <ol className={className}>
      {titles.map((title, index) => (
        <li key={title}>
          <TextLink tone="quiet" href={`#${idOf(title)}`} className="flex gap-3 py-2 lg:py-1">
            <span className="w-5 shrink-0 text-subtle-foreground tabular-nums">{index + 1}.</span>
            {title}
          </TextLink>
        </li>
      ))}
    </ol>
  )
}

/** Privacy and terms: numbered sections beside a contents list, closing with who to write to. */
export function LegalPage({
  title,
  updated,
  intro,
  sections,
  contact,
}: {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
  contact: LegalSection
}) {
  const all = [...sections, contact]
  const titles = all.map((section) => section.title)
  return (
    <article className="page-grid py-16 lg:py-24">
      <header className="max-w-[68ch]">
        <h1 className="text-h2">{title}</h1>
        <p className="mt-3 text-sm text-subtle-foreground">Last updated: {updated}</p>
        <p className="mt-8 text-body-lg text-pretty text-muted-foreground">{intro}</p>
      </header>
      <div className="mt-10 lg:mt-14 lg:grid lg:grid-cols-[17rem_minmax(0,68ch)] lg:gap-16 xl:gap-24">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <details className="group border-y border-border lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-heading font-semibold [&::-webkit-details-marker]:hidden">
              On this page
              <Plus aria-hidden className="size-5 text-primary transition-transform duration-300 ease-out group-open:rotate-45 motion-reduce:transition-none" />
            </summary>
            <Contents titles={titles} className="pb-4" />
          </details>
          <div className="text-sm max-lg:hidden">
            <p className="mb-3 font-heading text-base font-semibold">On this page</p>
            <Contents titles={titles} />
          </div>
        </nav>
        <div className="space-y-12 text-muted-foreground max-lg:mt-12 [&_h3]:mt-6 [&_h3]:font-heading [&_h3]:font-semibold [&_h3]:text-foreground [&_h3+*]:mt-2 [&_li]:text-pretty [&_p]:mt-4 [&_p]:text-pretty [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {all.map((section, index) => (
            <section key={section.title} id={idOf(section.title)}>
              <h2 className="text-h3 text-foreground">
                {index + 1}. {section.title}
              </h2>
              {section.body}
              {section === contact && <CompanyDetails />}
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}

/** The details still to come from the client show once they are filled in (`site-config.ts`). */
function CompanyDetails() {
  const { legalName, address, email, phone, phoneHref, cin, registeredOffice, grievanceContact } = siteConfig
  const rows: [string, React.ReactNode][] = [
    ['Company', legalName],
    ['CIN', cin],
    ['Registered office', registeredOffice],
    ['Address', address.join(', ')],
    ['Contact person', grievanceContact],
    ['Email', <TextLink key="email" href={`mailto:${email}`}>{email}</TextLink>],
    ['Phone', <TextLink key="phone" href={phoneHref}>{phone}</TextLink>],
  ]
  return (
    <dl className="mt-6 border-b border-border">
      {rows.map(([label, value]) =>
        value ? (
          <div key={label} className="grid gap-x-6 gap-y-1 border-t border-border py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="text-subtle-foreground">{label}</dt>
            <dd className="text-foreground">{value}</dd>
          </div>
        ) : null,
      )}
    </dl>
  )
}
