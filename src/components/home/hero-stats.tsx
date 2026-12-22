import { Counter } from '@/components/home/counter'

// 1px line art. Loops stop with the hero's pause button (data-paused) and under reduced motion.
const loop = 'motion-reduce:animate-none group-data-paused/hero:[animation-play-state:paused]'
const pulse = `animate-node-pulse [transform-box:fill-box] origin-center ${loop}`
const art = {
  viewBox: '0 0 128 72',
  fill: 'none',
  strokeWidth: 1,
  'aria-hidden': true,
  className: 'h-[4.5rem] w-32 shrink-0 stroke-line-strong max-xl:lg:w-24',
} as const

const devices = [[10, 20], [34, 8], [36, 38], [14, 56], [62, 24], [60, 60], [88, 10], [90, 44], [116, 26], [114, 62]]
const links = [[0, 1], [0, 2], [1, 4], [2, 3], [2, 4], [2, 5], [4, 6], [4, 7], [5, 7], [6, 8], [7, 8], [7, 9]]

export function DeviceNetwork() {
  return (
    <svg {...art}>
      <path d={links.map(([a, b]) => `M${devices[a]} L${devices[b]}`).join(' ')} />
      {devices.map(([cx, cy], index) => {
        const live = index % 3 === 1
        return (
          <g key={index}>
            {live && (
              <circle cx={cx} cy={cy} r={7} className={`stroke-primary ${pulse}`} style={{ animationDelay: `${index * 0.22}s` }} />
            )}
            <circle cx={cx} cy={cy} r={2.5} className={live ? 'fill-primary stroke-primary' : 'fill-card stroke-subtle-foreground'} />
          </g>
        )
      })}
    </svg>
  )
}

const sites = [[12, 12], [12, 60], [40, 6], [40, 66], [88, 6], [88, 66], [116, 12], [116, 60]]

export function SiteTopology() {
  return (
    <svg {...art}>
      <ellipse cx={64} cy={36} rx={34} ry={19} strokeDasharray="2 4" />
      {sites.map(([x, y], index) => (
        <g key={index}>
          <path d={`M64 36 L${x} ${y}`} className={index % 3 === 0 ? 'stroke-primary/60' : undefined} />
          <rect x={x - 4} y={y - 4} width={8} height={8} rx={1.5} className="fill-card stroke-subtle-foreground" />
        </g>
      ))}
      <circle cx={64} cy={36} r={15} className={`stroke-primary ${pulse}`} />
      <path d="M64 26 L73 31 V41 L64 46 L55 41 V31 Z" className="fill-card stroke-primary" />
      <circle cx={64} cy={36} r={2} className="fill-primary stroke-none" />
    </svg>
  )
}

const lanes = [9, 27, 45, 63]

function ProtocolBridge() {
  return (
    <svg {...art}>
      {lanes.map((y, index) => {
        const lane = `M14 ${y} H34 C48 ${y}, 46 36, 60 36`
        return (
          <g key={y}>
            <path d={lane} />
            <path
              d={lane}
              strokeDasharray="6 60"
              className={`animate-lane-flow stroke-primary ${loop}`}
              style={{ animationDelay: `${index * -0.6}s` }}
            />
            <rect x={6} y={y - 4} width={8} height={8} rx={1.5} className="fill-card stroke-subtle-foreground" />
          </g>
        )
      })}
      <rect x={60} y={24} width={24} height={24} rx={5} className="fill-card stroke-primary" />
      <path d="M66 36 H78 M74 32 L78 36 L74 40" className="stroke-primary" />
      <path d="M84 36 H106" className="stroke-primary/60" />
      <circle cx={114} cy={36} r={8} className="fill-card stroke-subtle-foreground" />
      <circle cx={114} cy={36} r={2.5} className="fill-primary stroke-none" />
    </svg>
  )
}

const stats = [
  { value: <Counter value={600000} suffix="+" duration={0.9} />, label: 'devices connected', detail: 'Cameras, alarms, sensors', Art: DeviceNetwork },
  { value: <Counter value={20000} suffix="+" duration={0.9} />, label: 'sites monitored', detail: 'One site to nationwide', Art: SiteTopology },
  { value: 'Any brand', label: 'no rip-and-replace', detail: 'ONVIF · RTSP · RTU · API', Art: ProtocolBridge },
]

export function HeroStats() {
  return (
    <ul
      aria-label="MonitoringHub at a glance"
      className="relative z-10 grid divide-border rounded-lg border border-border bg-card/85 backdrop-blur-md max-md:divide-y md:grid-cols-3 md:divide-x"
    >
      {stats.map(({ value, label, detail, Art }) => (
        <li key={label} className="flex items-center justify-between gap-4 p-6 md:max-lg:flex-col-reverse md:max-lg:items-start xl:px-8">
          <div>
            <p className="font-heading text-2xl leading-tight font-semibold whitespace-nowrap xl:text-[1.75rem]">{value}</p>
            <p className="text-sm text-foreground">{label}</p>
            <p className="mt-1.5 text-xs text-subtle-foreground">{detail}</p>
          </div>
          <Art />
        </li>
      ))}
    </ul>
  )
}
