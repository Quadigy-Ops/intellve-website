import { ActionLinkCta } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

// Source: "MonitoringHub 4 and your data: DPDP note", the client's note for customers, December 2026.
// Its privacy roadmap (encryption at rest, multi-factor login, a log of every view and more) is planned, so none of it is here.
const parts = [
  {
    title: 'Stays in your systems',
    items: [
      ['Full video recordings', 'in your VMS and recorders'],
      ['Employee and cardholder records', 'in HR and access control'],
      ['Live video', 'streamed for viewing, not stored'],
    ],
  },
  {
    title: 'Kept by MonitoringHub',
    items: [
      ['Alarm and event records', 'including access events with cardholder names'],
      ['Alert evidence', 'snapshots, clips and voice notes'],
      ['User accounts', 'with login history and the audit log'],
      ['Escalation contacts', 'with a log of the alerts delivered'],
    ],
  },
  {
    title: 'Only if you turn it on',
    items: [
      ['VaultHub', 'backup copies of footage'],
      ['SMS and WhatsApp alerts', 'sent through outside gateways'],
    ],
  },
] as const

/** What MonitoringHub keeps and what it only reads, for whoever answers for personal data. The middle part, what it keeps, is the lit one. */
export function DataFootprint() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="grid divide-border max-lg:divide-y lg:grid-cols-[1fr_1.15fr_1fr] lg:divide-x">
        {parts.map(({ title, items }, index) => (
          <div key={title} className={cn('p-6 lg:p-8', index === 1 && 'bg-raised/60')}>
            <h3 className="text-h3">{title}</h3>
            <ul className="mt-5">
              {items.map(([what, where]) => (
                <li key={what} className={cn('border-t py-3.5 last:pb-0', index === 1 ? 'border-primary/40' : 'border-border')}>
                  <span className="block font-heading text-[0.9375rem] leading-snug font-semibold">{what}</span>
                  <span className="mt-1 block text-base leading-snug text-muted-foreground">{where}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-5 border-t border-border p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8">
        <p className="max-w-[72ch] text-pretty text-muted-foreground">
          <span className="text-foreground">On-premises, it all runs on your own servers.</span> Nothing leaves your network unless you turn on a cloud or
          messaging feature.
        </p>
        <ActionLinkCta href="/contact" className="shrink-0">
          Ask About Your Data
        </ActionLinkCta>
      </div>
    </div>
  )
}
