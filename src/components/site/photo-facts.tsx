import Image from 'next/image'

import { cn } from '@/lib/utils'

/** Four short facts beside a heading, against a photograph that fades into the panel. */
export function PhotoFacts({ title, items, photo }: { title: string; items: readonly (readonly [title: string, text: string])[]; photo?: string }) {
  return (
    <div className="relative isolate overflow-hidden rounded-lg border border-border bg-card lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-x-8">
      {photo && (
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-64 mask-b-from-0% lg:inset-y-0 lg:right-auto lg:h-auto lg:w-[42%] lg:mask-r-from-30% lg:mask-r-to-92% lg:mask-b-from-0%">
          <Image src={photo} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
      )}
      <h2 className="flex items-end p-6 text-h2 max-lg:min-h-52 lg:p-9">{title}</h2>
      <dl className="grid gap-x-10 px-6 pb-3 sm:grid-cols-2 lg:px-9 lg:py-5">
        {items.map(([place, help], index) => (
          <div key={place} className={cn('border-border py-6', index > 0 && 'border-t', index === 1 && 'sm:border-t-0')}>
            <dt className="font-heading text-lg font-semibold">{place}</dt>
            <dd className="mt-1.5 max-w-[44ch] text-pretty text-muted-foreground">{help}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
