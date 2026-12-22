'use client'

import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

import { BrandTile } from '@/components/integrations/brand-tile'
import { categories } from '@/components/integrations/categories'
import { useHash } from '@/lib/use-hash'
import { cn } from '@/lib/utils'

function Direction({ title, items, back }: { title: string; items: string[]; back?: boolean }) {
  const Icon = back ? ArrowLeft : ArrowRight
  return (
    <div>
      <dt className="flex items-center gap-2.5 text-sm text-subtle-foreground">
        <Icon aria-hidden className={cn('size-4', back && 'text-primary')} />
        {title}
      </dt>
      <dd className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className={cn('rounded-full border px-3.5 py-1 font-heading text-sm font-medium', back ? 'border-primary/50 bg-primary/10' : 'border-line-strong')}
          >
            {item}
          </span>
        ))}
      </dd>
    </div>
  )
}

/**
 * One list, two layouts: an accordion on phones, and from `lg` a rail with the open panel beside it.
 * Every panel is in the HTML. Links such as /platform/integrations#access-control open their panel.
 */
export function CategoryExplorer() {
  const hash = useHash()
  const [picked, setPicked] = useState({ hash: '', id: '' })
  const linked = categories.some(({ id }) => id === hash) ? hash : ''
  const open = picked.id && picked.hash === hash ? picked.id : linked || categories[0].id

  return (
    <div className="lg:grid lg:grid-cols-[17rem_1fr] lg:grid-rows-[repeat(7,auto)_1fr] lg:gap-x-12">
      {categories.map(({ id, name, icon: Icon, text, sends, accepts, brands }, index) => {
        const on = open === id
        return (
          <div key={id} className="border-t border-border last:border-b lg:contents">
            <h3 id={id} className="scroll-mt-28 lg:col-start-1" style={{ gridRow: index + 1 }}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${id}-panel`}
                onClick={() => setPicked({ hash, id })}
                className={cn(
                  'group relative flex min-h-16 w-full cursor-pointer items-center gap-4 text-left font-heading text-lg font-semibold transition-colors lg:rounded-md lg:px-5',
                  on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {on && (
                  <motion.span
                    layoutId="integration-category"
                    aria-hidden
                    style={{ borderRadius: 14 }}
                    transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.35 }}
                    className="absolute inset-0 border border-primary/50 bg-card max-lg:hidden"
                  />
                )}
                <Icon aria-hidden className={cn('relative size-5 shrink-0', on && 'text-primary')} strokeWidth={1.75} />
                <span className="relative flex-1">{name}</span>
                <ChevronDown aria-hidden className={cn('size-5 shrink-0 text-primary transition-transform duration-300 motion-reduce:transition-none lg:hidden', on && 'rotate-180')} />
              </button>
            </h3>
            <div
              id={`${id}-panel`}
              role="region"
              aria-labelledby={id}
              className={cn(
                'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none lg:col-start-2 lg:row-span-full lg:row-start-1 lg:block',
                on ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
              )}
            >
              <motion.div
                initial={false}
                animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10 }}
                transition={{ duration: on ? 0.4 : 0, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden lg:h-full lg:rounded-lg lg:border lg:border-border lg:bg-card lg:p-10"
              >
                <p className="max-w-[62ch] text-body-lg text-muted-foreground max-lg:text-body">{text}</p>
                <dl className="mt-7 grid gap-6 sm:grid-cols-2">
                  {sends && <Direction title="Into MonitoringHub" items={sends} />}
                  {accepts && <Direction back={id !== 'notifications'} title={id === 'notifications' ? 'Out to your team' : 'Back to the device, where supported'} items={accepts} />}
                </dl>
                <p className="mt-8 mb-3 text-sm text-subtle-foreground">Works with</p>
                <ul className="grid grid-cols-2 gap-3 pb-7 sm:grid-cols-3 lg:grid-cols-4 lg:pb-0 xl:grid-cols-5">
                  {brands.map((brand) => (
                    <li key={brand}>
                      <BrandTile name={brand} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
