import { circle, elbow, frame, square } from '@/components/site/line-art'

// One 240 x 120 drawing per capability, and for the short facts in `DrawnPanel`: `rest` is the setting, `lit` the part that draws itself in cyan when its cell is lit.
type Art = readonly [rest: string, lit: string]
const range = (length: number) => Array.from({ length }, (_, index) => index)
// Rounded, so the server and the browser write the same number.
const polar = (x: number, y: number, r: number, turn: number) => `${(x + r * Math.cos(turn)).toFixed(1)} ${(y + r * Math.sin(turn)).toFixed(1)}`
const many = (length: number, path: (index: number) => string) => range(length).map(path).join('')
const tick = (x: number, y: number) => `M${x - 6} ${y}L${x - 1} ${y + 5}L${x + 7} ${y - 6}`
const cross = (x: number, y: number) => `M${x - 5} ${y - 5}l10 10m0 -10l-10 10`
const person = (x: number, y: number) => `${circle(x, y - 9, 6)}M${x - 11} ${y + 13}V${y + 10}A11 10 0 0 1 ${x + 11} ${y + 10}V${y + 13}`
const camera = (x: number, y: number) => `M${x - 18} ${y - 10}H${x + 8}V${y + 10}H${x - 18}ZM${x + 8} ${y - 2}L${x + 18} ${y - 8}V${y + 8}L${x + 8} ${y + 2}`
const sheet = (x: number, y: number) => `M${x} ${y}H${x + 46}L${x + 60} ${y + 14}V${y + 84}H${x}ZM${x + 46} ${y}V${y + 14}H${x + 60}`
const slab = (y: number) => `M120 ${y}L172 ${y + 20}L120 ${y + 40}L68 ${y + 20}Z`
/** The outer end of one of twelve spokes, long and short by turns. */
const spoke = (i: number): [x: number, y: number] => [Math.round(120 + (i % 2 ? 46 : 34) * Math.cos((i * Math.PI) / 6) * 1.5), Math.round(60 + (i % 2 ? 46 : 34) * Math.sin((i * Math.PI) / 6))]
const four = many(4, (i) => frame(66 + (i % 2) * 56, 10 + Math.floor(i / 2) * 42, 52, 38, 4))

const art = {
  mosaic: [many(12, (i) => (i % 4 < 2 && i < 8 ? '' : frame(58 + (i % 4) * 32, 12 + Math.floor(i / 4) * 32, 28, 28, 3))), `${frame(58, 12, 60, 60, 4)}M88 32V52M78 42H98`],
  wall: [`${many(6, (i) => frame(45 + (i % 3) * 52, 12 + Math.floor(i / 3) * 36, 46, 31, 2))}M90 104H150M120 84V104`, frame(39, 6, 162, 78, 5)],
  ptz: [`${circle(120, 60, 16)}M120 8V36M120 84V112M68 60H96M144 60H172`, `${circle(120, 60, 4)}M86 26A48 48 0 0 1 154 26M154 94A48 48 0 0 1 86 94M144 26H154V16M96 94H86V104`],
  score: [`M72 92A56 56 0 1 1 168 92${many(5, (i) => `M${polar(120, 64, 44, Math.PI * (1 + i / 4))}L${polar(120, 64, 36, Math.PI * (1 + i / 4))}`)}`, `M72 92A56 56 0 0 1 156 21M120 64L146 40${circle(120, 64, 4)}`],
  sync: [`${four}M40 106H200`, 'M104 6V112M160 6V94M40 106H104M98 106L104 100L110 106L104 112Z'],
  timeline: [`${frame(84, 10, 72, 48, 5)}M36 88H204${many(13, (i) => `M${36 + i * 14} 83V93`)}`, `M36 88H134M134 66V104${circle(134, 88, 5)}M112 24L130 34L112 44Z`],
  talk: [`${camera(62, 60)}${person(182, 62)}`, 'M98 44A22 22 0 0 1 98 76M110 34A36 36 0 0 1 110 86M150 48A18 18 0 0 0 150 72M138 40A30 30 0 0 0 138 80'],
  clip: [`${frame(40, 28, 160, 64, 4)}M40 42H200M40 78H200${many(9, (i) => `M${56 + i * 16} 28V42M${56 + i * 16} 78V92`)}`, 'M98 18H88V102H98M142 18H152V102H142'],
  queue: [many(4, (i) => (i === 1 ? '' : `${frame(50, 8 + i * 27, 140, 22, 4)}M84 ${19 + i * 27}H${[160, 0, 148, 154][i]}M58 ${14 + i * 27}H74V${24 + i * 27}H58Z`)), `${frame(44, 34, 152, 24, 4)}M84 46H168M56 40H74V52H56Z`],
  calendar: [`${frame(66, 14, 108, 94, 6)}M66 36H174M88 8V20M152 8V20${many(12, (i) => (i === 6 ? '' : square(84 + (i % 4) * 24, 51 + Math.floor(i / 4) * 20, 6)))}`, `${square(132, 71, 8)}${tick(132, 71)}`],
  funnel: [`M84 12H156L132 58V98L108 108V58Z${many(5, (i) => circle(30 + (i % 2) * 14, 16 + i * 18, 4))}M52 24H78M52 56H92`, `M120 20V108M144 60H204M196 52L204 60L196 68${circle(120, 14, 3)}`],
  balance: [`${circle(56, 60, 12)}${person(184, 22)}${person(184, 60)}${person(184, 98)}${elbow(68, 60, 116, 22, 166)}${elbow(68, 60, 116, 98, 166)}`, `M68 60H166${circle(56, 60, 5)}M158 53L166 60L158 67`],
  escalate: ['M44 104H84V76H124V48H164V20H204', `${circle(64, 88, 6)}${circle(104, 60, 6)}${circle(144, 32, 6)}M72 80L96 66M112 52L136 38M152 26L176 10M166 9L176 10L174 20`],
  checklist: [`${frame(70, 8, 100, 104, 6)}${many(3, (i) => `${square(90, 34 + i * 28, 7)}M106 ${34 + i * 28}H${[154, 144, 150][i]}`)}`, many(3, (i) => tick(90, 34 + i * 28))],
  review: [`${person(58, 58)}${person(182, 58)}${frame(96, 30, 48, 60, 4)}M106 44H134M106 54H128M72 60H94M146 60H166`, `${tick(114, 74)}${tick(130, 74)}`],
  report: [`${sheet(90, 18)}M102 40H128M102 50H136M102 90V62M102 90H140`, 'M104 82L114 72L122 77L138 62M52 60H82M74 52L82 60L74 68'],
  shield: ['M120 8L160 22V56C160 82 142 100 120 112C98 100 80 82 80 56V22ZM40 60H72M168 60H200', `${frame(106, 56, 28, 24, 3)}M111 56V48A9 9 0 0 1 129 48V56M120 65V71`],
  door: [`M86 110V12H154V110M66 110H174${circle(142, 64, 3)}`, `${frame(108, 54, 24, 20, 3)}M113 54V47A7 7 0 0 1 127 47V54`],
  siren: ['M92 92V64A28 28 0 0 1 148 64V92M80 92H160V106H80Z', 'M120 24V8M84 36L72 24M156 36L168 24M74 64H58M166 64H182M120 58V76'],
  relay: [`M36 60H88M152 60H204${circle(92, 60, 4)}${circle(148, 60, 4)}${frame(70, 22, 100, 76, 6)}`, 'M92 56L146 44M120 34V20M114 26L120 20L126 26M170 60H204M196 52L204 60L196 68'],
  test: [`${frame(36, 38, 52, 44, 5)}${frame(152, 38, 52, 44, 5)}M50 92H74M62 82V92`, `M88 50H150M142 43L150 50L142 57M152 72H90M98 65L90 72L98 79${tick(178, 60)}`],
  log: [`${frame(56, 10, 128, 100, 6)}${many(4, (i) => `${circle(74, 30 + i * 20, 4)}M88 ${30 + i * 20}H${[166, 150, 160, 144][i]}`)}`, `M74 34V46M74 54V66M74 74V86${many(4, (i) => circle(74, 30 + i * 20, 2))}`],
  rule: [`M60 32L88 60L60 88L32 60Z${frame(108, 42, 40, 36, 5)}${frame(168, 42, 40, 36, 5)}`, 'M52 60L58 66L69 54M88 60H106M99 53L106 60L99 67M148 60H166M159 53L166 60L159 67'],
  template: [`${frame(70, 10, 100, 100, 6)}M84 30H124M84 82H156M84 94H140`, `${frame(84, 42, 34, 14, 7)}${frame(124, 42, 32, 14, 7)}${frame(84, 62, 48, 14, 7)}`],
  webhook: [`${frame(32, 36, 60, 48, 6)}${frame(148, 36, 60, 48, 6)}M44 52H80M44 64H70M168 52L160 60L168 68M188 52L196 60L188 68`, 'M92 60H146M138 52L146 60L138 68M182 50L174 70'],
  compose: ['M56 16H184V84H112L92 104V84H56Z', 'M74 36H166M74 50H150M74 64H128M160 100H204M196 92L204 100L196 108'],
  group: [`${circle(120, 60, 50)}${person(120, 34)}${person(94, 74)}${person(146, 74)}`, circle(120, 60, 56)],
  channels: [`${circle(52, 60, 14)}${many(3, (i) => frame(148, 10 + i * 37, 52, 26, 5))}M160 18L174 27L188 18M160 54H188M160 60H180M166 100L172 105L184 92`, `${elbow(66, 60, 106, 23, 146)}M66 60H146${elbow(66, 60, 106, 97, 146)}`],
  delivery: [`M48 104H196${many(4, (i) => frame(58 + i * 34, [30, 44, 22, 52][i], 22, 74 - [30, 44, 22, 52][i] + 30, 2))}`, many(4, (i) => tick(69 + i * 34, [16, 30, 8, 38][i]))],
  jobs: [many(4, (i) => `${frame(48, 14 + i * 26, 144, 12, 6)}`), many(4, (i) => `M54 ${20 + i * 26}H${[186, 158, 186, 104][i]}`)],
  missing: [many(18, (i) => (i === 9 ? '' : circle(50 + (i % 6) * 28, 28 + Math.floor(i / 6) * 32, 7))), `${circle(134, 60, 12)}${cross(134, 60)}`],
  backup: [`${frame(36, 32, 60, 56, 5)}${circle(66, 54, 11)}M46 78H86${frame(144, 32, 60, 56, 5)}M144 50H204M144 68H204`, 'M96 46H142M134 39L142 46L134 53M96 74H142M134 67L142 74L134 81'],
  retention: ['M44 8V112M44 24H196M44 48H196M44 72H196M44 96H196', 'M44 24H176M44 48H112M44 72H148M44 96H88M176 18V30M112 42V54M148 66V78M88 90V102'],
  slabs: [`${slab(72)}${slab(50)}`, `${slab(28)}M120 4V38M112 30L120 38L128 30`],
  dashboard: [`${frame(44, 8, 152, 104, 6)}M44 28H196M56 96H112M124 40H184V64H124ZM124 74H184V98H124Z`, 'M58 84L70 68L82 76L94 54L108 62M132 56L142 50L152 54L164 46L176 50'],
  response: [`${circle(120, 62, 44)}${many(12, (i) => `M${polar(120, 62, 38, (i * Math.PI) / 6)}L${polar(120, 62, 42, (i * Math.PI) / 6)}`)}M112 10H128`, 'M120 18A44 44 0 0 1 164 62M120 62V34M120 62L138 62'],
  uptime: ['M32 100H208M32 24H208', 'M32 60H84L94 36L108 86L120 48L128 60H208'],
  mail: [`${frame(36, 24, 76, 72, 5)}M36 42H112M54 18V30M94 18V30${many(6, (i) => square(56 + (i % 3) * 18, 57 + Math.floor(i / 3) * 20, 5))}`, `M112 60H138M130 53L138 60L130 67${frame(144, 40, 60, 42, 4)}M146 43L174 64L202 43`],
  merge: [`${many(3, (i) => frame(36, 10 + i * 37, 44, 26, 5))}${frame(144, 24, 60, 72, 5)}M156 40H192M156 52H184`, `${elbow(80, 23, 112, 60, 142)}M80 60H142${elbow(80, 97, 112, 60, 142)}M156 82L168 72L176 77L192 64`],
  drill: [`${circle(120, 18, 9)}${many(3, (i) => circle(64 + i * 56, 60, 8))}${many(5, (i) => circle(120 + (i - 2) * 26, 102, 6))}M113 24L70 54M120 27V52`, `M127 24L170 54${circle(176, 60, 8)}M174 68L172 96${circle(172, 102, 6)}`],
  target: [`M44 104H196M44 104V12${many(4, (i) => frame(60 + i * 34, [46, 34, 40, 28][i], 20, 104 - [46, 34, 40, 28][i], 2))}`, `M44 52H196${many(4, (i) => tick(70 + i * 34, [36, 24, 30, 18][i] - 2))}`],
  layout: [`${frame(44, 10, 92, 46, 5)}${frame(44, 64, 42, 46, 5)}${frame(94, 64, 42, 46, 5)}`, `${frame(148, 22, 48, 88, 5)}M172 6V14M158 80V96M168 66V96M178 74V96M188 58V96M140 40H146`],
  devices: [many(24, (i) => ([4, 13].includes(i) ? '' : circle(43 + (i % 8) * 22, 38 + Math.floor(i / 8) * 24, 6))), `${circle(131, 38, 6)}${circle(153, 62, 6)}M36 100H204M36 100V94M204 100V94`],
  dial: [`${frame(36, 14, 168, 92, 6)}${camera(76, 60)}M116 34H184M116 52H172M116 70H180M116 88H160`, `${circle(76, 60, 30)}${many(4, (i) => `M116 ${34 + i * 18}H${[150, 164, 140, 152][i]}`)}`],
  gateway: [`${frame(96, 38, 48, 44, 5)}${many(3, (i) => `${square(46, 24 + i * 36, 9)}${elbow(55, 24 + i * 36, 76, 60, 96)}`)}M108 70H132`, `M144 60H204M196 52L204 60L196 68${circle(110, 52, 2.5)}${circle(120, 52, 2.5)}${circle(130, 52, 2.5)}`],
  blip: ['M32 80H72L78 54L84 80H136', 'M32 34H208M136 80H148L156 14H190L198 80H208'],
  ticket: ['M52 26H188V48A12 12 0 0 0 188 72V94H52V72A12 12 0 0 0 52 48ZM140 26V94', 'M68 46H122M68 60H112M68 74H118M156 60L162 66L174 54'],
  trend: [`M44 12V104H200${many(3, (i) => `M44 ${32 + i * 24}H200`)}`, `M52 88L78 72L100 78L126 50L150 56L190 24${circle(190, 24, 4)}`],
  predict: [`M44 12V104H200M52 30L76 34L98 32L120 44M52 80H200`, `M120 44L134 54M142 60L156 72M164 80L176 92${circle(120, 44, 5)}${circle(180, 96, 5)}`],
  register: [`${frame(48, 10, 144, 100, 6)}M48 32H192M96 10V110M144 10V110M48 58H192M48 84H192`, 'M54 45H88M102 45H136M150 45H184M48 32H192V58H48Z'],
  import: [`${sheet(40, 18)}M52 44H88M52 58H84M52 72H88${frame(148, 18, 60, 84, 5)}M148 38H208M148 60H208M148 82H208M168 18V102`, 'M106 60H142M134 52L142 60L134 68'],
  assign: [`M40 34H108V50A8 8 0 0 0 108 66V84H40V66A8 8 0 0 0 40 50ZM52 50H88M52 62H78${person(178, 60)}`, `M116 59H152M144 51L152 59L144 67${circle(178, 60, 30)}`],
  close: [`${frame(64, 10, 112, 100, 6)}M80 30H132M80 42H120`, `${frame(80, 56, 80, 38, 4)}M90 68H146M90 80H124${tick(146, 82)}`],
  warranty: [`M120 8L160 22V56C160 82 142 100 120 112C98 100 80 82 80 56V22Z`, `${circle(120, 56, 22)}M120 42V56L130 62`],
  firmware: [`${camera(66, 60)}${frame(118, 24, 86, 72, 6)}M130 42H178M130 56H164`, `${circle(66, 60, 30)}M96 60H118M130 78H154${tick(182, 77)}`],
  network: [`${frame(30, 40, 48, 40, 5)}${camera(54, 60)}${many(3, (i) => frame(168, 22 + i * 27, 42, 21, 4))}M94 46H152M94 74H152`, `M78 60H112${frame(112, 52, 22, 18, 3)}M117 52V47A6 6 0 0 1 129 47V52M134 60H168`],
  login: [`${frame(52, 10, 136, 100, 6)}M68 28H108${frame(68, 40, 104, 22, 4)}${frame(68, 74, 104, 22, 4)}`, `M78 51H112${many(5, (i) => circle(81 + i * 12, 85, 3))}${tick(158, 51)}`],
  bandwidth: [`M36 104H204${many(14, (i) => `M${42 + i * 12} 104V98`)}`, 'M36 84H100V22H148V84H204M118 42L132 52L118 62Z'],
  estate: [many(12, (i) => { const [x, y] = spoke(i); return `M${polar(120, 60, 18, (i * Math.PI) / 6)}L${polar(120, 60, i % 2 ? 40 : 28, (i * Math.PI) / 6)}${circle(x, y, 5)}` }), `${circle(120, 60, 18)}${circle(120, 60, 5)}${[1, 5, 9].map((i) => circle(...spoke(i), 9)).join('')}`],
  enterprises: ['M32 106H208M44 106V46H84V106M100 106V14H140V106M156 106V58H196V106', 'M54 62H74M54 78H74M110 30H130M110 46H130M110 62H130M110 78H130M166 74H186M166 90H186'],
  saving: [`M44 10V104H200${many(5, (i) => frame(56 + i * 28, 32 + i * 13, 18, 72 - i * 13, 2))}`, 'M58 18L178 70M166 72L178 70L172 59'],
  deploy: [`${frame(34, 24, 46, 60, 5)}M44 38H70M44 54H70M44 70H70M106 78A14 14 0 0 1 108 50A20 20 0 0 1 146 46A16 16 0 0 1 148 78Z${frame(172, 28, 40, 52, 5)}M172 42H212`, 'M57 84V104H192V80M127 78V104'],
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
