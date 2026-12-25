import { HubArt } from '@/components/home/hub-art'
import { GlideItem, GlideList } from '@/components/site/glide'
import { TextLink } from '@/components/ui/intellve-ui'

const hub = (name: string) => (
  <TextLink href={`/platform/${name.toLowerCase()}`} className="font-medium">
    {name}
  </TextLink>
)

// Copy: section 04 of Roles_Overview_Website_Copy_Draft_v2.docx.
const teams = [
  { team: 'Security', art: 'AlarmHub', text: <>{hub('AlarmHub')} raises it with live video from {hub('WatchHub')} and the escalation path to follow.</> },
  { team: 'IT / Facilities', art: 'PulseHub', text: <>{hub('PulseHub')} confirms the site’s cameras and panels are working.</> },
  { team: 'CFO / COO', art: 'InsightHub', text: <>{hub('InsightHub')} records the response and shows recurring issues across sites.</> },
]

/** One alert on the left, wired to the three teams that use it. The wire to the lit team turns cyan. */
export function SharedAlert() {
  return (
    <div className="lg:grid lg:grid-cols-[minmax(17rem,24rem)_1fr] lg:gap-24">
      <div className="relative flex flex-col justify-between gap-8 rounded-lg bg-brand-tile p-7 text-brand-foreground lg:p-8">
        <Perimeter />
        <p>
          <span className="block font-heading text-[1.75rem] leading-tight font-semibold tracking-tight">Intrusion alert</span>
          <span className="mt-1.5 block text-brand-foreground/85">A remote site</span>
        </p>
        <span aria-hidden className="absolute bg-primary max-lg:top-full max-lg:left-1/2 max-lg:h-8 max-lg:w-px lg:top-1/2 lg:left-full lg:h-px lg:w-12" />
      </div>
      <GlideList initial="Security" className="relative grid gap-4 max-lg:mt-8 lg:auto-rows-fr">
        {teams.map(({ team, art, text }, index) => (
          <GlideItem
            key={team}
            name={team}
            className="grid items-center gap-x-8 gap-y-3 rounded-lg border border-border bg-card p-6 [--rest:var(--input)] sm:grid-cols-[9rem_1fr] lg:p-7 xl:grid-cols-[11rem_1fr]"
          >
            {/* The wire: a trunk shared by the rows, and a stub to this one. Rows are equal, so the middle one meets the alert. */}
            {index !== 1 && (
              <span
                aria-hidden
                style={index === 0 ? { top: '50%', bottom: 'calc(-50% - 1rem)' } : { bottom: '50%', top: 'calc(-50% - 1rem)' }}
                className="pointer-events-none absolute -left-12 w-px bg-line-strong transition-colors duration-300 group-data-active:bg-primary max-lg:hidden"
              />
            )}
            <span aria-hidden className="pointer-events-none absolute top-1/2 -left-12 h-px w-12 bg-line-strong transition-colors duration-300 group-data-active:bg-primary max-lg:hidden" />
            <HubArt hub={art} className="max-w-36 xl:max-w-44" />
            <div>
              <h3 className="text-h3">{team}</h3>
              <p className="mt-2 max-w-[52ch] text-body-lg text-muted-foreground">{text}</p>
            </div>
          </GlideItem>
        ))}
      </GlideList>
    </div>
  )
}

/** A site plan with one breach on its perimeter. */
function Perimeter() {
  return (
    <svg aria-hidden viewBox="0 0 320 200" fill="none" className="w-full overflow-visible stroke-brand-foreground/35">
      <path d="M20 40L70 12H300V160L250 188H20Z" strokeDasharray="6 5" />
      <path d="M84 62H176V136H84ZM84 98H138M138 62V136M200 62H258V104H200ZM200 124H258V142H200Z" />
      <path d="M48 162H224M48 154V170M224 154V170" />
      {[[20, 40], [70, 12], [300, 12], [20, 188]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={4} className="fill-brand" />
      ))}
      <circle cx={300} cy={112} r={26} strokeDasharray="2 4" className="stroke-primary-hover" />
      <circle cx={300} cy={112} r={13} className="stroke-primary-hover" />
      <circle cx={300} cy={112} r={4.5} stroke="none" className="fill-primary-hover" />
      <path d="M287 112H258" className="stroke-primary-hover" />
    </svg>
  )
}
