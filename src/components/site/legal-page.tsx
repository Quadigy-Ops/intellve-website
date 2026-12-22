import { TextLink } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

export type LegalSection = { title: string; body: (string | string[])[] }

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}) {
  return (
    <article className="page-grid py-16 lg:py-24 *:max-w-[68ch]">
      <h1 className="text-h2">{title}</h1>
      <p className="mt-3 text-sm text-subtle-foreground">Last updated: {updated}</p>
      <p className="mt-8 text-body-lg text-muted-foreground">{intro}</p>
      {sections.map((section) => (
        <section key={section.title} className="mt-12">
          <h2 className="text-h3">{section.title}</h2>
          {section.body.map((block) =>
            Array.isArray(block) ? (
              <ul key={block[0]} className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                {block.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p key={block} className="mt-4 text-muted-foreground">
                {block}
              </p>
            ),
          )}
        </section>
      ))}
      <section className="mt-12 border-t border-border pt-8">
        <h2 className="text-h3">Contact and grievances</h2>
        <address className="mt-4 text-muted-foreground not-italic">
          {siteConfig.name}
          <br />
          {siteConfig.address.join(', ')}
          <br />
          <TextLink href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </TextLink>
          {' · '}
          <TextLink href={siteConfig.phoneHref}>
            {siteConfig.phone}
          </TextLink>
        </address>
      </section>
    </article>
  )
}
