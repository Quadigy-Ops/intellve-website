import { Counter } from '@/components/home/counter'

const stats = [
  { value: <Counter value={600000} suffix="+" duration={0.9} />, label: 'devices connected', detail: 'Cameras, alarms, sensors' },
  { value: <Counter value={20000} suffix="+" duration={0.9} />, label: 'sites monitored', detail: 'One site to nationwide' },
  { value: 'Any brand', label: 'no rip-and-replace', detail: 'ONVIF · RTSP · RTU · API' },
]

export function HeroStats() {
  return (
    <ul
      aria-label="MonitoringHub at a glance"
      className="relative z-10 grid divide-border rounded-lg border border-border bg-card/85 backdrop-blur-md max-md:divide-y md:grid-cols-3 md:divide-x"
    >
      {stats.map(({ value, label, detail }) => (
        <li key={label} className="p-6 xl:px-8">
          <p className="font-heading text-2xl leading-tight font-semibold whitespace-nowrap xl:text-[1.75rem]">{value}</p>
          <p className="text-sm text-foreground">{label}</p>
          <p className="mt-1.5 text-xs text-subtle-foreground">{detail}</p>
        </li>
      ))}
    </ul>
  )
}
