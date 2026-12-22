import Image from 'next/image'

import { cn } from '@/lib/utils'

// Logo files supplied for the MonitoringHub page. Brands without a file are typeset instead.
// `plate` marks artwork drawn for a light background.
const logos: Record<string, { file: string; plate?: boolean }> = {
  Dahua: { file: 'cam-2.png' },
  Uniview: { file: 'unv.png' },
  Luxriot: { file: 'vms-2.svg' },
  Texecom: { file: 'ids-logo.png' },
  Securico: { file: 'securico.png' },
  'Smart I': { file: 'smarti.jpg', plate: true },
  Vighnaharta: { file: 'vighnaharta.jpg', plate: true },
  Gallagher: { file: 'gallagher.jpg' },
  RAX: { file: 'rax.png' },
}

export function BrandTile({ name, className }: { name: string; className?: string }) {
  const logo = logos[name]
  return (
    <div className={cn('flex h-28 flex-col items-center justify-center gap-2.5 rounded-md border border-border bg-background px-4', className)}>
      {logo ? (
        <>
          <span className={cn('grid h-11 w-full max-w-32 place-items-center', logo.plate && 'max-w-24 rounded-sm bg-white')}>
            <Image
              src={`/monitoringhub/brands/${logo.file}`}
              alt={`${name}, integrated with Intellve MonitoringHub`}
              width={128}
              height={44}
              className="h-11 w-full object-contain"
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
