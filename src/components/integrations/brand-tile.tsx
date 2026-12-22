import Image from 'next/image'

import { logos, logoSrc } from '@/components/integrations/brands'
import { cn } from '@/lib/utils'

export function BrandTile({ name, className }: { name: string; className?: string }) {
  const logo = logos[name]
  return (
    <div className={cn('flex h-28 flex-col items-center justify-center gap-2.5 rounded-md border border-border bg-card px-4', className)}>
      {logo ? (
        <>
          <span className={cn('flex h-11 items-center justify-center', logo.ink === 'dark' && 'rounded-[12px] bg-white/95 px-4 py-2')}>
            <Image
              src={logoSrc(logo)}
              alt={`${name}, integrated with Intellve MonitoringHub`}
              width={Math.round((logo.width / logo.height) * 40)}
              height={40}
              className={cn('w-auto max-w-28 object-contain', logo.ink === 'dark' ? 'h-7 mix-blend-multiply' : 'h-10')}
            />
          </span>
          <span className="text-sm text-muted-foreground">{name}</span>
        </>
      ) : (
        <span className="text-center font-heading text-lg leading-tight font-semibold">{name}</span>
      )}
    </div>
  )
}
