import { cn } from '@/lib/utils'

// 1px line art, one drawing per Hub, plus two for the platform beneath them. `trace` lines take their colour from the card (see `lights-up`
// in globals.css): quiet at rest, cyan when the card is hovered, focused or pressed.
const trace = 'stroke-(--trace) transition-[stroke] duration-300'
const node = 'fill-card stroke-(--trace) transition-[stroke] duration-300'
const spot = 'fill-primary'

function Watch() {
  return (
    <>
      {[0, 1, 2].flatMap((col) =>
        [0, 1].map((row) => <rect key={`${col}${row}`} x={36 + col * 58} y={18 + row * 44} width={52} height={38} rx={3} className={node} />),
      )}
      <path d="M36 118 H204 M36 114 V122 M204 114 V122" className={trace} />
      <path d="M100 26 V22 H104 M136 22 H140 V26 M140 48 V52 H136 M104 52 H100 V48" className="stroke-primary" />
      <circle cx={120} cy={37} r={8} className={trace} />
      <circle cx={120} cy={37} r={2.5} className={spot} />
      <circle cx={138} cy={118} r={3.5} className={spot} />
    </>
  )
}

function Alarm() {
  return (
    <>
      {[20, 36, 52, 68, 84, 100, 116].map((y) => (
        <g key={y}>
          <circle cx={26} cy={y} r={2.5} className={node} />
          <path d={y === 68 ? 'M29 68 H92' : `M29 ${y} H84`} className={trace} />
          {y !== 68 && <path d={`M84 ${y - 4} V${y + 4}`} className={trace} />}
        </g>
      ))}
      <path d="M92 14 V122 L134 84 V52 Z" className={node} />
      <path d="M92 68 H186" className="stroke-primary" />
      <circle cx={200} cy={68} r={24} strokeDasharray="2 4" className={trace} />
      <circle cx={200} cy={68} r={14} className={node} />
      <circle cx={200} cy={68} r={4} className={spot} />
    </>
  )
}

function Control() {
  return (
    <>
      {[[34, 28], [34, 108], [206, 28], [206, 108]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <path d={`M120 68 H${x < 120 ? 74 : 166} V${y} H${x}`} className={trace} />
          <rect x={x - 16} y={y - 9} width={32} height={18} rx={9} className={node} />
          <circle cx={x + 7} cy={y} r={4.5} className={y === 28 ? spot : node} />
        </g>
      ))}
      <path d="M120 28 L155 48 V88 L120 108 L85 88 V48 Z" className={node} />
      <rect x={106} y={64} width={28} height={22} rx={3} className="stroke-primary" />
      <path d="M111 64 V57 A9 9 0 0 1 129 57 V64" className="stroke-primary" />
      <circle cx={120} cy={75} r={2.5} className={spot} />
    </>
  )
}

function Broadcast() {
  return (
    <>
      {[18, 32, 46].map((r) => (
        <path key={r} d={`M${60 + r * 0.7} ${68 - r * 0.7} A${r} ${r} 0 0 1 ${60 + r * 0.7} ${68 + r * 0.7}`} className={trace} />
      ))}
      <path d="M60 68 L46 118 M60 68 L74 118 M51 100 H69" className={trace} />
      <circle cx={60} cy={68} r={4} className={spot} />
      {[28, 68, 108].map((y) => (
        <g key={y}>
          <path d={`M110 68 C140 68, 136 ${y}, 164 ${y}`} className={y === 68 ? 'stroke-primary' : trace} />
          <rect x={164} y={y - 12} width={44} height={24} rx={4} className={node} />
          <path d={`M173 ${y - 3} H199 M173 ${y + 4} H189`} className={trace} />
        </g>
      ))}
    </>
  )
}

function Vault() {
  const slab = (x: number, y: number) => `M${x} ${y} L${x + 38} ${y + 17} L${x} ${y + 34} L${x - 38} ${y + 17} Z`
  return (
    <>
      {[62, 44, 26].map((y) => (
        <path key={y} d={slab(70, y)} strokeDasharray="3 3" className={node} />
      ))}
      <path d="M112 68 H146 M140 62 L146 68 L140 74" className="stroke-primary" />
      {[68, 50, 32].map((y) => (
        <path key={y} d={slab(188, y - 6)} className={node} />
      ))}
      <path d="M150 43 V79 L188 96 L226 79 V43" className={trace} />
      <circle cx={188} cy={43} r={3} className={spot} />
    </>
  )
}

function Insight() {
  const bars = [30, 46, 38, 62, 54, 78]
  return (
    <>
      <path d="M36 16 V116 H208" className={trace} />
      <path d="M36 91 H208 M36 66 H208 M36 41 H208" strokeDasharray="2 5" className={trace} />
      {bars.map((h, index) => (
        <rect key={index} x={50 + index * 26} y={116 - h} width={14} height={h} rx={1.5} className={node} />
      ))}
      <path d={`M${bars.map((h, index) => `${57 + index * 26} ${106 - h}`).join(' L')}`} className="stroke-primary" />
      <circle cx={187} cy={28} r={3.5} className={spot} />
    </>
  )
}

function Pulse() {
  return (
    <>
      {[24, 112].flatMap((y) =>
        Array.from({ length: 9 }, (_, index) => (
          <circle key={`${y}${index}`} cx={32 + index * 22} cy={y} r={4} className={y === 24 && index === 6 ? spot : node} />
        )),
      )}
      <path d="M20 68 H72 L82 54 L94 88 L108 40 L122 78 L130 68 H164" className={trace} />
      <path d="M164 68 H220" strokeDasharray="3 4" className={trace} />
      <path d="M164 32 V60" strokeDasharray="2 3" className="stroke-primary" />
      <circle cx={164} cy={68} r={8} className={node} />
      <circle cx={164} cy={68} r={3} className={spot} />
    </>
  )
}

function Asset() {
  return (
    <>
      <path d="M74 24 L112 44 V88 L74 108 L36 88 V44 Z" className={node} />
      <path d="M36 44 L74 64 L112 44 M74 64 V108 M55 34 L93 54 V68" className={trace} />
      <path d="M112 66 H138" className="stroke-primary" />
      <rect x={138} y={24} width={70} height={84} rx={4} className={node} />
      {[42, 58, 74, 90].map((y) => (
        <g key={y}>
          <circle cx={150} cy={y} r={2.5} className={y === 58 ? spot : node} />
          <path d={`M160 ${y} H${y === 74 ? 186 : 198}`} className={y === 58 ? 'stroke-primary' : trace} />
        </g>
      ))}
    </>
  )
}

/** Devices of different makes joining one platform. */
function Connect() {
  return (
    <>
      {[20, 52, 84, 116].map((y, index) => (
        <g key={y}>
          <path d={`M62 ${y} H96 L128 68`} className={trace} />
          {index % 2 === 0 ? (
            <rect x={34} y={y - 9} width={28} height={18} rx={3} className={node} />
          ) : (
            <circle cx={50} cy={y} r={10} className={node} />
          )}
          <circle cx={index % 2 === 0 ? 48 : 50} cy={y} r={2.5} className={spot} />
        </g>
      ))}
      <path d="M128 68 H158" className="stroke-primary" />
      <rect x={158} y={36} width={54} height={64} rx={6} className={node} />
      <path d="M168 52 H202 M168 68 H202 M168 84 H190" className={trace} />
      <circle cx={158} cy={68} r={3.5} className={spot} />
    </>
  )
}

/** One session, behind a lock. */
function Secure() {
  return (
    <>
      <rect x={40} y={20} width={160} height={96} rx={6} className={node} />
      <path d="M40 38 H200" className={trace} />
      {[50, 60, 70].map((x) => (
        <circle key={x} cx={x} cy={29} r={2.5} className={node} />
      ))}
      <circle cx={120} cy={77} r={30} strokeDasharray="2 4" className={trace} />
      <rect x={106} y={73} width={28} height={22} rx={3} className="stroke-primary" />
      <path d="M111 73 V66 A9 9 0 0 1 129 66 V73" className="stroke-primary" />
      <circle cx={120} cy={84} r={2.5} className={spot} />
      <path d="M54 66 H78 M54 77 H72 M54 88 H78 M162 66 H186 M168 77 H186 M162 88 H186" className={trace} />
    </>
  )
}

const drawings: Record<string, () => React.JSX.Element> = {
  WatchHub: Watch,
  AlarmHub: Alarm,
  ControlHub: Control,
  BroadcastHub: Broadcast,
  VaultHub: Vault,
  InsightHub: Insight,
  PulseHub: Pulse,
  AssetHub: Asset,
  Connect,
  Secure,
}

/** Pass `fine` where the drawing is small: its lines stay 1px instead of thinning with it. */
export function HubArt({ hub, fine, className }: { hub: string; fine?: boolean; className?: string }) {
  const Drawing = drawings[hub]
  return (
    <svg aria-hidden viewBox="0 0 240 136" fill="none" strokeWidth={1} className={cn('w-full', fine && '[&_*]:[vector-effect:non-scaling-stroke]', className)}>
      <Drawing />
    </svg>
  )
}
