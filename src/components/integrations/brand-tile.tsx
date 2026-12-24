import Image from 'next/image'

import { logos, logoSrc, type Logo } from '@/components/integrations/brands'
import { cn } from '@/lib/utils'

/** The artwork without its file's empty margins, as large as fits in `width` by `height`. It narrows with its tile. */
function LogoArt({ alt, logo, width, height }: { alt: string; logo: Logo; width: number; height: number }) {
  const [left, top, artWidth, artHeight] = logo.art ?? [0, 0, logo.width, logo.height]
  const fitted = Math.min(width, (height * artWidth) / artHeight)
  const scale = fitted / artWidth
  return (
    <span className="relative block max-w-full overflow-hidden" style={{ width: fitted, aspectRatio: `${artWidth} / ${artHeight}` }}>
      <Image
        src={logoSrc(logo)}
        alt={alt}
        width={Math.round(logo.width * scale)}
        height={Math.round(logo.height * scale)}
        className={cn('absolute h-auto max-w-none', logo.ink === 'dark' ? 'mix-blend-multiply' : 'mix-blend-screen')}
        style={{ width: `${(logo.width / artWidth) * 100}%`, left: `${(-left / artWidth) * 100}%`, top: `${(-top / artHeight) * 100}%` }}
      />
    </span>
  )
}

/** Every logo gets the same room, so the white plates are all one size. `compact` is one line of a list: the logo alone, or the name where there is no logo file. There a dark logo's white plate is the whole tile. The plate is opaque so that white-backed files blend into it. */
export function BrandTile({ name, compact, alt = `${name}, integrated with Intellve MonitoringHub`, className }: { name: string; compact?: boolean; /** For a logo that stands for something other than an integration. */ alt?: string; className?: string }) {
  const logo = logos[name]
  const plate = logo?.ink === 'dark'
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-md border',
        compact && plate ? 'border-transparent bg-zinc-100' : 'border-border bg-card',
        compact ? 'h-16 px-2' : 'h-28 gap-2.5 px-4',
        className,
      )}
    >
      {logo ? (
        compact ? (
          <LogoArt alt={alt} logo={logo} width={100} height={42} />
        ) : (
          <>
            <span className={cn('flex h-14 w-full max-w-[8.5rem] items-center justify-center', plate && 'rounded-[12px] bg-zinc-100 px-3')}>
              <LogoArt alt={alt} logo={logo} width={112} height={42} />
            </span>
            <span className="text-sm text-muted-foreground">{name}</span>
          </>
        )
      ) : (
        <span className={cn('text-center font-heading leading-tight font-semibold', compact ? 'text-[0.9375rem]' : 'text-lg')}>{name}</span>
      )}
    </div>
  )
}
