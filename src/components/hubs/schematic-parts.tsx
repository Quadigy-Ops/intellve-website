import { box, frame, glyph, lettering } from '@/components/site/line-art'
import { Lit, type At, type Clock } from '@/components/site/schematic'
import { cn } from '@/lib/utils'

/** A device or step: a 40px box with a glyph in it that lights as `at` says. */
export function Station({ clock, d, x, y, at }: { clock: Clock; d: string; x: number; y: number; at: At }) {
  const outline = frame(x - 20, y - 20, 40, 40)
  return (
    <>
      <path d={outline} className={box} />
      <path d={d} transform={`translate(${x} ${y})`} className={glyph} />
      <Lit clock={clock} d={outline} at={at} />
      <Lit clock={clock} d={d} transform={`translate(${x} ${y})`} at={at} />
    </>
  )
}

export function Label({ x, y, anchor, children }: { x: number; y: number; anchor?: 'middle' | 'end'; children: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={cn(lettering, 'max-sm:text-[13px]')}>
      {children}
    </text>
  )
}
