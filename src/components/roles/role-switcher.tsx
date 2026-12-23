'use client'

import { ExplorerTabs } from '@/components/home/explorer-tabs'
import { RoleSchematic } from '@/components/roles/role-schematic'
import { ActionLinkCta, TextLink } from '@/components/ui/intellve-ui'
import type { RoleSlug } from '@/content/roles'

type View = { tab: string; question: string; priority: string; workflow: string; measure: string; hubs: readonly string[] }

// Copy: sections 02 and 03 of Roles_Overview_Website_Copy_Draft_v2.docx. Measures: the role drafts.
const views: Record<RoleSlug, View> = {
  'security-head': {
    tab: 'Security Head',
    question: 'Which alerts are real, and who is responding?',
    priority: 'Faster, consistent response at every site.',
    workflow: 'Verify alerts with live video, follow standard operating procedures (SOPs) on screen and escalate automatically when response slips.',
    measure: '200,000 daily events filtered to the 2,000 that need action.',
    hubs: ['WatchHub', 'AlarmHub', 'VaultHub', 'ControlHub'],
  },
  'cfo-coo': {
    tab: 'CFO / COO',
    question: 'What does monitoring cost us, and can we prove compliance?',
    priority: 'Lower costs. Lower risk. Audit-ready.',
    workflow: 'Cover more sites with a leaner team, extend equipment life, keep evidence safe and produce compliance reports in minutes.',
    measure: 'Savings of around ₹100 crore at one 3,500-branch network.',
    hubs: ['AssetHub', 'VaultHub', 'InsightHub', 'PulseHub'],
  },
  'it-facilities-lead': {
    tab: 'IT / Facilities Lead',
    question: 'What is offline right now, and will new systems work with what we own?',
    priority: 'Catch failures before they become blind spots.',
    workflow: 'Track every camera, recorder and panel, raise service tickets automatically, back up footage away from the site and keep warranties in one register.',
    measure: '120+ integrations, with no hardware refresh.',
    hubs: ['PulseHub', 'VaultHub', 'AssetHub', 'ControlHub'],
  },
}

const slugs = Object.keys(views) as RoleSlug[]

/** The three decision-makers, compared on the same four lines. */
export function RoleSwitcher() {
  return (
    <ExplorerTabs
      label="Roles"
      tabs={slugs.map((slug) => ({ value: slug, label: views[slug].tab }))}
      panelClassName="pt-8 lg:pt-10"
      bodyClassName="lg:grid-cols-[1.25fr_1fr] xl:gap-x-24"
      aside={(slug) => <RoleSchematic result role={slug as RoleSlug} className="mt-10" />}
    >
      {(slug) => {
        const { tab, question, priority, workflow, measure, hubs } = views[slug as RoleSlug]
        return (
          <div className="flex h-full flex-col">
            <h3 className="max-w-[24ch] font-heading text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)] leading-[1.18] font-semibold tracking-tight">
              “{question}”
            </h3>
            <dl className="mt-8 lg:mt-auto lg:pt-8">
              {[
                ['Priority', priority],
                ['Workflow', workflow],
                ['Measured by', measure],
              ].map(([term, detail]) => (
                <div key={term} className="grid gap-x-8 gap-y-1 border-t border-border py-4 sm:grid-cols-[8.5rem_1fr]">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="max-w-[56ch] font-medium">{detail}</dd>
                </div>
              ))}
              <div className="grid gap-x-8 border-y border-border py-2 sm:grid-cols-[8.5rem_1fr] sm:items-center">
                <dt className="text-muted-foreground max-sm:pt-2">Powered by</dt>
                <dd className="flex flex-wrap gap-x-5">
                  {hubs.map((hub) => (
                    <TextLink key={hub} href={`/platform/${hub.toLowerCase()}`} className="inline-flex min-h-11 items-center font-medium">
                      {hub}
                    </TextLink>
                  ))}
                </dd>
              </div>
            </dl>
            <ActionLinkCta href={`/solutions/roles/${slug}`} className="mt-7">
              Explore {tab}
            </ActionLinkCta>
          </div>
        )
      }}
    </ExplorerTabs>
  )
}
