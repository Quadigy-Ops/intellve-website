import { cn } from '@/lib/utils'

// The page's icon set: 1px lines on a 40 x 40 grid. `d` takes the card's colour (see `lights-up` in
// globals.css), `lit` and `dots` stay cyan. Decorative: the text beside each one carries the meaning.
type Glyph = { d: string; lit?: string; dots?: [number, number][] }

const ring = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
const shield = 'M20 4L34 9V19C34 28 28 33 20 36C12 33 6 28 6 19V9Z'
const camera = 'M5 12H25V28H5ZM25 17L35 12V28L25 23'
const waves = 'M12 12A11 11 0 0 0 12 28M28 12A11 11 0 0 1 28 28M7 7A18 18 0 0 0 7 33M33 7A18 18 0 0 1 33 33'

const glyphs = {
  // Built for scale
  scale: { d: 'M4 14V4H14M26 4H36V14M36 26V36H26M14 36H4V26', lit: 'M14 14H26V26H14Z', dots: [[20, 20]] },
  unified: { d: `M12 12L16 16M28 12L24 16M12 28L16 24M28 28L24 24${ring(9, 9, 4)}${ring(31, 9, 4)}${ring(9, 31, 4)}${ring(31, 31, 4)}`, lit: ring(20, 20, 6), dots: [[20, 20]] },
  proven: { d: shield, lit: 'M14 20L18 24L26 15' },
  modular: { d: 'M4 4H18V18H4ZM4 22H18V36H4ZM22 22H36V36H22Z', lit: 'M29 5V17M23 11H35' },
  // What's broken, and what it leads to
  silo: { d: 'M4 6H12V34H4ZM28 6H36V34H28ZM4 13H12M28 13H36', lit: 'M16 6H24V34H16ZM16 13H24' },
  unrelated: { d: `M12 11L16 14M12 29L16 26M28 20H25${ring(8, 8, 4)}${ring(8, 32, 4)}${ring(32, 20, 4)}`, lit: 'M18 17L23 23M23 17L18 23' },
  failed: { d: camera, lit: 'M6 36L34 4' },
  lockIn: { d: 'M8 18H32V35H8ZM13 18V12A7 7 0 0 1 27 12V18', lit: 'M20 26V30', dots: [[20, 25]] },
  clock: { d: `${ring(20, 20, 16)}M20 4V7M20 33V36M4 20H7M33 20H36`, lit: 'M20 11V20L26 24' },
  operator: { d: `${ring(20, 11, 6)}M7 35C7 26 13 21 20 21C27 21 33 26 33 35`, lit: 'M14 28H26V36H14Z' },
  overload: { d: 'M12 28V19A8 8 0 0 1 28 19V28L31 32H9ZM17 35H23', lit: 'M5 9L9 12M35 9L31 12M20 3V7' },
  remote: { d: 'M20 37C12 28 8 22 8 16A12 12 0 0 1 32 16C32 22 28 28 20 37Z', lit: ring(20, 16, 4) },
  uncorrelated: { d: `${ring(9, 9, 4)}${ring(31, 9, 4)}${ring(9, 31, 4)}${ring(31, 31, 4)}`, lit: ring(20, 20, 4), dots: [[9, 9], [31, 9], [9, 31], [31, 31]] },
  // Systems
  camera: { d: camera, dots: [[11, 18]] },
  access: { d: 'M8 18H32V35H8ZM13 18V12A7 7 0 0 1 27 12V18', lit: 'M20 25V30' },
  intrusion: { d: shield, lit: 'M20 13V22', dots: [[20, 27]] },
  fire: { d: 'M20 4C22 12 31 16 31 25A11 11 0 0 1 9 25C9 20 12 17 14 14C15 18 17 19 19 19C18 13 18 9 20 4Z', lit: 'M16 28A4 4 0 0 0 24 28' },
  sensors: { d: waves, lit: ring(20, 20, 3) },
  building: { d: 'M9 4H31V36H9ZM17 36V29H23V36', lit: 'M14 11H18M22 11H26M14 17H18M22 17H26M14 23H18M22 23H26' },
  // The four stages
  aggregate: { d: 'M5 20L20 28L35 20M5 27L20 35L35 27', lit: 'M20 5L35 13L20 21L5 13Z' },
  normalise: { d: 'M5 5H17V17H5ZM23 5H35V17H23ZM5 23H17V35H5Z', lit: 'M23 23H35V35H23Z' },
  action: { d: 'M11 28V18A9 9 0 0 1 29 18V28L32 32H8ZM17 36H23', lit: 'M20 4V9', dots: [[20, 20]] },
  analytics: { d: 'M4 36H36M9 36V26M17 36V20M25 36V23M33 36V13', lit: 'M9 19L17 12L25 15L33 5' },
  // Outcomes
  team: { d: `${ring(20, 12, 7)}M6 35C6 27 12 22 20 22C28 22 34 27 34 35`, dots: [[20, 12]] },
  health: { d: 'M3 6H37V34H3Z', lit: 'M7 20H13L17 12L23 29L27 20H33' },
  freedom: { d: 'M8 18H32V35H8Z', lit: 'M13 18V12A7 7 0 0 1 26.500 9.500', dots: [[20, 26]] },
  // Key features
  email: { d: 'M4 9H36V31H4Z', lit: 'M4 9L20 22L36 9' },
  sms: { d: 'M4 7H36V28H18L10 35V28H4Z', dots: [[13, 17.5], [20, 17.5], [27, 17.5]] },
  whatsapp: { d: 'M20 4A16 16 0 1 1 12 33.900L5 36L7 29A16 16 0 0 1 20 4Z', lit: 'M14 13C14 21 19 26 27 26L28 22L24 20L22 22C20 21 19 20 18 18L20 16L18 12Z' },
  noServer: { d: 'M5 6H35V17H5ZM5 23H35V34H5ZM16 11.500H30M16 28.500H30', lit: 'M3 37L37 3', dots: [[10, 11.5], [10, 28.5]] },
  recorder: { d: 'M3 12H37V28H3ZM18 20H31', dots: [[9, 20]] },
  devices: { d: 'M2 8H27V30H2ZM2 13H27M7 19H18M7 24H14', lit: 'M30 14H38V32H30Z', dots: [[34, 29]] },
  upgrades: { d: 'M34 17A14.500 14.500 0 0 0 8 12M6 23A14.500 14.500 0 0 0 32 28', lit: 'M8 5V12H15M32 35V28H25' },
  // The nine modules
  alarm: { d: 'M11 28V18A9 9 0 0 1 29 18V28L32 32H8ZM17 36H23', dots: [[20, 20]] },
  control: { d: 'M4 10H36M4 20H36M4 30H36', lit: `${ring(13, 10, 3)}${ring(26, 20, 3)}${ring(17, 30, 3)}` },
  vault: { d: 'M6 10A14 5 0 0 1 34 10A14 5 0 0 1 6 10M6 10V30A14 5 0 0 0 34 30V10', lit: 'M6 20A14 5 0 0 0 34 20' },
  asset: { d: 'M5 5H20L36 21L21 36L5 20Z', lit: ring(13, 13, 3) },
  ai: { d: `M12 10L26 18M12 30L26 22${ring(8, 8, 4)}${ring(8, 32, 4)}`, lit: ring(30, 20, 5) },
  // Scenarios
  bank: { d: 'M4 15L20 5L36 15ZM8 15V30M16 15V30M24 15V30M32 15V30M5 30H35M3 35H37', dots: [[20, 11]] },
  truck: { d: 'M3 9H24V29H3ZM24 16H31L37 22V29H24', lit: `${ring(11, 31, 3.5)}${ring(30, 31, 3.5)}` },
  hotel: { d: 'M4 8V34M4 28H36V34M36 28V22C36 19 34 17 31 17H16V28', lit: ring(10, 21, 3.5) },
  factory: { d: 'M4 35V17L14 11V17L24 11V17L31 13V5H36V35Z', lit: 'M10 24H14V28H10ZM18 24H22V28H18ZM26 24H30V28H26Z' },
  refinery: { d: 'M3 36H37M5 36V16A7 3 0 0 1 19 16V36M5 16A7 3 0 0 0 19 16M25 36V8H32V36M25 15H32M25 22H32', lit: 'M19 28H25', dots: [[28.5, 4]] },
  city: { d: 'M3 36H37M6 36V18H15V36M15 36V6H26V36M26 36V14H34V36', lit: 'M19 12H22M19 18H22M19 24H22' },
  train: { d: 'M10 4H30V28H10ZM10 17H30M14 28L9 36M26 28L31 36M11.500 32H28.500', lit: 'M15 9H25', dots: [[15, 22.5], [25, 22.5]] },
  rack: { d: 'M8 4H32V36H8ZM8 14.500H32M8 25.500H32', lit: 'M19 9.500H27M19 20H27M19 31H27', dots: [[13, 9.5], [13, 20], [13, 31]] },
  hospital: { d: 'M5 36V13H35V36ZM13 13V5H27V13', lit: 'M20 18V30M14 24H26' },
  campus: { d: 'M20 6L37 14L20 22L3 14ZM9 17V28C9 32 31 32 31 28V17', lit: 'M37 14V28' },
  // Partners
  integrators: { d: `M12 9H28M10 13L17.500 27M30 13L22.500 27${ring(8, 9, 4)}${ring(32, 9, 4)}`, lit: ring(20, 31, 4) },
  chip: { d: 'M11 11H29V29H11ZM16 11V5M24 11V5M16 35V29M24 35V29M5 16H11M5 24H11M29 16H35M29 24H35', lit: 'M16 16H24V24H16Z' },
  cloud: { d: 'M11 31H29A8 8 0 0 0 30 15A11 11 0 0 0 9 14.500A8.500 8.500 0 0 0 11 31Z', dots: [[20, 23]] },
  console: { d: 'M4 7H36V28H4ZM13 35H27M20 28V35', lit: 'M17 13L25 17.500L17 22Z' },
} satisfies Record<string, Glyph>

export type IconName = keyof typeof glyphs

export function LineIcon({ name, className }: { name: IconName; className?: string }) {
  const { d, lit, dots }: Glyph = glyphs[name]
  return (
    <svg aria-hidden viewBox="0 0 40 40" fill="none" strokeWidth={1} className={cn('size-10 shrink-0', className)}>
      <path d={d} vectorEffect="non-scaling-stroke" className="stroke-(--trace,var(--input)) transition-[stroke] duration-300" />
      {lit && <path d={lit} vectorEffect="non-scaling-stroke" className="stroke-(--lit,var(--primary))" />}
      {dots?.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={1.75} className="fill-(--lit,var(--primary))" />)}
    </svg>
  )
}
