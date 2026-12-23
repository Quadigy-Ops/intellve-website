import { circle, elbow, frame } from '@/components/site/line-art'

// One 240 x 120 drawing for the lead capability of each Hub: `rest` is the setting, `lit` the part that draws itself in cyan when its cell is lit.
type Art = readonly [rest: string, lit: string]
const range = (length: number) => Array.from({ length }, (_, index) => index)
// Rounded, so the server and the browser write the same number.
const many = (length: number, path: (index: number) => string) => range(length).map(path).join('')
const cross = (x: number, y: number) => `M${x - 5} ${y - 5}l10 10m0 -10l-10 10`

const art = {
  mosaic: [many(12, (i) => (i % 4 < 2 && i < 8 ? '' : frame(58 + (i % 4) * 32, 12 + Math.floor(i / 4) * 32, 28, 28, 3))), `${frame(58, 12, 60, 60, 4)}M88 32V52M78 42H98`],
  funnel: [`M84 12H156L132 58V98L108 108V58Z${many(5, (i) => circle(30 + (i % 2) * 14, 16 + i * 18, 4))}M52 24H78M52 56H92`, `M120 20V108M144 60H204M196 52L204 60L196 68${circle(120, 14, 3)}`],
  shield: ['M120 8L160 22V56C160 82 142 100 120 112C98 100 80 82 80 56V22ZM40 60H72M168 60H200', `${frame(106, 56, 28, 24, 3)}M111 56V48A9 9 0 0 1 129 48V56M120 65V71`],
  channels: [`${circle(52, 60, 14)}${many(3, (i) => frame(148, 10 + i * 37, 52, 26, 5))}M160 18L174 27L188 18M160 54H188M160 60H180M166 100L172 105L184 92`, `${elbow(66, 60, 106, 23, 146)}M66 60H146${elbow(66, 60, 106, 97, 146)}`],
  missing: [many(18, (i) => (i === 9 ? '' : circle(50 + (i % 6) * 28, 28 + Math.floor(i / 6) * 32, 7))), `${circle(134, 60, 12)}${cross(134, 60)}`],
  backup: [`${frame(36, 32, 60, 56, 5)}${circle(66, 54, 11)}M46 78H86${frame(144, 32, 60, 56, 5)}M144 50H204M144 68H204`, 'M96 46H142M134 39L142 46L134 53M96 74H142M134 67L142 74L134 81'],
  dashboard: [`${frame(44, 8, 152, 104, 6)}M44 28H196M56 96H112M124 40H184V64H124ZM124 74H184V98H124Z`, 'M58 84L70 68L82 76L94 54L108 62M132 56L142 50L152 54L164 46L176 50'],
  devices: [many(24, (i) => ([4, 13].includes(i) ? '' : circle(43 + (i % 8) * 22, 38 + Math.floor(i / 8) * 24, 6))), `${circle(131, 38, 6)}${circle(153, 62, 6)}M36 100H204M36 100V94M204 100V94`],
} satisfies Record<string, Art>

export type CapabilityArt = keyof typeof art

/** At rest the setting takes `--rest` and its key lines a quiet cyan, so the picture reads before anyone points at it. In a lit cell every line takes `--trace`, and the key ones draw themselves. */
export function CapabilityDrawing({ name, className }: { name: CapabilityArt; className?: string }) {
  const [rest, lit] = art[name]
  return (
    <svg aria-hidden viewBox="0 0 240 120" fill="none" className={className}>
      <path d={rest} vectorEffect="non-scaling-stroke" className="stroke-(--trace) transition-[stroke,opacity] duration-300 group-data-active:opacity-60" />
      <path d={lit} vectorEffect="non-scaling-stroke" className="stroke-primary/70 transition-opacity duration-300 group-data-active:opacity-0" />
      <path
        d={lit}
        pathLength={1}
        // This line scales with the drawing, because browsers can't draw in a non-scaling one: `--ink` evens it out in a large cell.
        className="stroke-primary [stroke-width:var(--ink,2)] opacity-0 [stroke-dasharray:1_1] [stroke-dashoffset:1] motion-safe:group-data-active:animate-draw-in group-data-active:opacity-100 motion-reduce:[stroke-dashoffset:0]"
      />
    </svg>
  )
}
