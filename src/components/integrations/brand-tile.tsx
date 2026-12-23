import Image from 'next/image'

import { logos, logoSrc } from '@/components/integrations/brands'
import { cn } from '@/lib/utils'

/** `compact` is one line of a list: the logo alone, or the name where there is no logo file. */
export function BrandTile({ name, compact, className }: { name: string; compact?: boolean; className?: string }) {
  const logo = logos[name]
  return (
    <div className={cn('flex flex-col items-center justify-center rounded-md border border-border bg-card', compact ? 'h-16 px-2' : 'h-28 gap-2.5 px-4', className)}>
      {logo ? (
        <>
          <span className={cn('flex h-11 items-center justify-center', logo.ink === 'dark' && 'rounded-[12px] bg-white/95 px-4 py-2', compact && 'h-10 px-2.5 py-1.5')}>
            <Image
              src={logoSrc(logo)}
              alt={`${name}, integrated with Intellve MonitoringHub`}
              width={Math.round((logo.width / logo.height) * 40)}
              height={40}
              className={cn('w-auto object-contain', compact ? 'max-w-20' : 'max-w-28', logo.ink === 'dark' ? 'h-7 mix-blend-multiply' : compact ? 'h-8' : 'h-10')}
            />
          </span>
          {!compact && <span className="text-sm text-muted-foreground">{name}</span>}
        </>
      ) : (
        <span className={cn('text-center font-heading leading-tight font-semibold', compact ? 'text-[0.9375rem]' : 'text-lg')}>{name}</span>
      )}
    </div>
  )
}
