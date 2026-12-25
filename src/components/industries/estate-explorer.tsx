'use client'

import { ExplorerTabs } from '@/components/home/explorer-tabs'
import { EstateDiagram, estates } from '@/components/industries/estate-diagram'

export function EstateExplorer() {
  return (
    <ExplorerTabs
      label="Types of site"
      tabs={estates.map(({ id, tab }) => ({ value: id, label: tab }))}
      panelClassName="pt-6 lg:pt-8"
      aside={(value) => (
        // 310px on desktop, growing only if the text beside it runs taller, so both columns end level.
        <div className="relative mt-6 h-[280px] overflow-hidden rounded-lg border border-border bg-card lg:mt-8 lg:h-auto lg:min-h-[310px]">
          <EstateDiagram estate={estates.find(({ id }) => id === value)!} />
        </div>
      )}
    >
      {(value) => {
        const { title, text, facts } = estates.find(({ id }) => id === value)!
        return (
          <div className="flex h-full flex-col">
            <h3 className="font-heading text-[1.75rem] leading-tight lg:max-xl:text-h3 font-semibold tracking-tight text-balance">{title}</h3>
            <p className="mt-3 mb-5 max-w-[54ch] text-body-lg text-muted-foreground lg:text-base">{text}</p>
            <dl className="mt-auto">
              {facts.map(([term, detail]) => (
                <div key={term} className="grid gap-x-8 gap-y-1 border-t border-border py-2.5 last:border-b sm:grid-cols-[8.5rem_1fr] lg:max-xl:grid-cols-[7rem_1fr] lg:max-xl:text-base">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="font-medium">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        )
      }}
    </ExplorerTabs>
  )
}
