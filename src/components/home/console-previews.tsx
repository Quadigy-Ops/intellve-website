import Image from 'next/image'

import { cn } from '@/lib/utils'

// What each separate console shows in step 1 of the response preview. Decorative.

export function CameraFeeds() {
  return (
    <div className="grid grid-cols-[1.7fr_1fr_1fr] gap-1.5">
      {['logistics', 'manufacturing', 'banking'].map((image, index) => (
        <div key={image} className="relative h-16 overflow-hidden rounded-sm">
          <Image
            src={`/home/${image}.webp`}
            alt=""
            fill
            sizes="260px"
            className={cn('object-cover object-[50%_65%]', index > 0 && 'opacity-40')}
          />
          {index === 0 && <span className="absolute top-[38%] left-[34%] h-[46%] w-[24%] border border-warning" />}
        </div>
      ))}
    </div>
  )
}

const swipes = [3, 5, 2, 6, 4, 3, 7, 4, 2, 5, 3, 2, 1, 2, 1, 1, 10, 1]

export function AccessActivity() {
  return (
    <div className="flex h-12 items-end gap-[3px] border-b border-border">
      {swipes.map((count, index) => (
        <span
          key={index}
          className={cn('flex-1 rounded-t-[1px]', count === 10 ? 'bg-warning' : 'bg-line-strong')}
          style={{ height: `${count * 10}%` }}
        />
      ))}
    </div>
  )
}

export function AlarmZones() {
  return (
    <div className="grid h-12 grid-cols-4 gap-1">
      {Array.from({ length: 8 }, (_, index) => (
        <span
          key={index}
          className={cn(
            'grid place-items-center rounded-[4px] border text-xs tabular-nums',
            index === 3 ? 'border-destructive bg-destructive/15 font-semibold text-destructive' : 'border-border text-subtle-foreground',
          )}
        >
          {index + 1}
        </span>
      ))}
    </div>
  )
}
