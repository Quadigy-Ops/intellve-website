// What the 1px schematics share: line and lettering classes, and device glyphs drawn around 0,0 in a 20px square.
export const wire = 'stroke-border'
export const box = 'fill-background stroke-border'
export const glyph = 'stroke-input'
export const lettering = 'fill-muted-foreground font-heading text-[11px] font-medium tracking-[0.1em] uppercase'

export const glyphs = {
  camera: 'M-9 -5H4V5H-9ZM4 -1L9 -4V4L4 1',
  door: 'M-6 9V-9H6V9M-9 9H9M2.5 -1V2',
  perimeter: 'M-7 9V-8M0 9V-8M7 9V-8M-10 -3H10M-10 4H10',
  branch: 'M-8 9V-1M8 9V-1M-10 9H10M-10 -1L-7 -8H7L10 -1ZM-2.5 9V3H2.5V9',
  recorder: 'M-9 -7H9V7H-9ZM-2.5 -3.5L3.5 0L-2.5 3.5Z',
  panel: 'M-7 -9H7V9H-7ZM-3.5 -5H3.5M-3.5 -1H3.5M-1 5H1',
  api: 'M-4 -6L-9 0L-4 6M4 -6L9 0L4 6',
}
