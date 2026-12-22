import { CertificationStrip } from '@/components/home/certification-strip'
import { AccessArt, ChainArt, DeployArt, GovernArt, ScaleArt } from '@/components/home/enterprise-art'
import { Reveal } from '@/components/home/reveal'
import { cn } from '@/lib/utils'

function Cell({
  title,
  text,
  order,
  className,
  children,
}: {
  title: string
  text: string
  order: number
  className?: string
  children?: React.ReactNode
}) {
  return (
    <Reveal order={order} className={cn('flex flex-col rounded-lg border border-border bg-card p-7 transition-[border-color] duration-300 lights-up hover:border-primary/40 lg:p-8', className)}>
      <h3 className="text-h3">{title}</h3>
      <p className="mt-2.5 text-muted-foreground">{text}</p>
      {children && <div className="mt-auto pt-8">{children}</div>}
    </Reveal>
  )
}

export function EnterpriseBento() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
      <Cell
        order={0}
        className="lg:col-span-5"
        title="Built to scale"
        text="No software limit on sites or cameras, from one location to thousands."
      >
        <ScaleArt />
      </Cell>

      <Cell
        order={1}
        className="lg:col-span-7"
        title="Deploy your way"
        text="On-premises, private cloud, software as a service (SaaS) or hybrid, on Windows or Linux."
      >
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 text-sm font-medium sm:grid-cols-4">
          {['On-premises', 'Private cloud', 'SaaS', 'Hybrid'].map((mode) => (
            <li key={mode}>
              <DeployArt mode={mode} />
              <span className="mt-3 block">{mode}</span>
            </li>
          ))}
        </ul>
      </Cell>

      <Cell
        order={0}
        className="lg:col-span-4"
        title="Governed by design"
        text="Role-based access, with data kept separate by region or business unit."
      >
        <GovernArt />
      </Cell>

      <Cell
        order={1}
        className="lg:col-span-5"
        title="Every action on record"
        text="Audit logs that can’t be edited, for every alert and command."
      >
        <div aria-hidden className="flex items-stretch gap-4">
          <ChainArt className="h-[7.125rem] shrink-0" />
          <ul className="flex-1 text-sm text-subtle-foreground tabular-nums">
            {[
              ['02:14:21', 'Live view checked'],
              ['02:14:34', 'Siren sounded'],
              ['02:14:52', 'Site guard reached'],
            ].map(([time, entry]) => (
              <li key={time} className="flex h-[2.375rem] items-center gap-5 not-first:border-t not-first:border-border">
                {time}
                <span className="text-muted-foreground">{entry}</span>
              </li>
            ))}
          </ul>
        </div>
      </Cell>

      <Cell
        order={2}
        className="max-lg:md:col-span-2 lg:col-span-3"
        title="Secure access"
        text="Encrypted credentials, one session per user and account lockout."
      >
        <AccessArt />
      </Cell>

      <CertificationStrip className="md:col-span-2 lg:col-span-12" />
    </div>
  )
}

