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

// Path builders. Everything is a path, so any shape can be traced or lit.
export const circle = (x: number, y: number, r: number) => `M${x} ${y - r}A${r} ${r} 0 1 1 ${x - 0.01} ${y - r}`
export const square = (x: number, y: number, half: number) => `M${x - half} ${y - half}H${x + half}V${y + half}H${x - half}Z`
export const frame = (x: number, y: number, width: number, height: number, r = 8) =>
  `M${x + r} ${y}H${x + width - r}Q${x + width} ${y} ${x + width} ${y + r}V${y + height - r}Q${x + width} ${y + height} ${x + width - r} ${y + height}H${x + r}Q${x} ${y + height} ${x} ${y + height - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`
/** One of the eight parts of the MonitoringHub ring, drawn around 0,0. Part 0 starts at the top, and they go clockwise. */
export const ringPart = (part: number, outer: number, inner: number) => {
  const [from, to] = [part, part + 1].map((n, end) => (n * Math.PI) / 4 - Math.PI / 2 + (end ? -0.06 : 0.06))
  const at = (radius: number, angle: number) => `${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`
  return `M${at(outer, from)}A${outer} ${outer} 0 0 1 ${at(outer, to)}L${at(inner, to)}A${inner} ${inner} 0 0 0 ${at(inner, from)}Z`
}
/** Across, up or down at `bend`, then across again, with rounded corners. */
export const elbow = (x1: number, y1: number, bend: number, y2: number, x2: number) => {
  if (y1 === y2) return `M${x1} ${y1}H${x2}`
  const r = y2 > y1 ? 8 : -8
  return `M${x1} ${y1}H${bend - 8}Q${bend} ${y1} ${bend} ${y1 + r}V${y2 - r}Q${bend} ${y2} ${bend + 8} ${y2}H${x2}`
}
