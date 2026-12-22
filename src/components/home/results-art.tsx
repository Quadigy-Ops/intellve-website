'use client'

import { motion } from 'motion/react'

// 1px architectural drawings, one per sector tab. They draw in, then a signal runs the lines a few
// times and stops. Decorative: the metrics beside them carry the facts.
const base = 'stroke-line-strong'
const lit = 'stroke-primary'
const body = 'fill-card stroke-line-strong'
const spot = 'fill-primary'

function Draw({ d, order = 0, className = base }: { d: string; order?: number; className?: string }) {
  return (
    <motion.path
      d={d}
      className={className}
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: order * 0.07, ease: [0.16, 1, 0.3, 1] }}
    />
  )
}

/** A line with a cyan signal travelling along it, three passes and out. */
function Signal({ d, order = 0 }: { d: string; order?: number }) {
  return (
    <>
      <Draw d={d} order={order} />
      <path
        d={d}
        strokeDasharray="10 56"
        style={{ animationDelay: `${0.8 + order * 0.15}s` }}
        className="animate-lane-flow stroke-primary opacity-0 [animation-iteration-count:3] in-data-live:opacity-100 motion-reduce:hidden"
      />
    </>
  )
}

function Node({ x, y, r = 3 }: { x: number; y: number; r?: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r + 5} className="stroke-primary/40" />
      <circle cx={x} cy={y} r={r} className={spot} />
    </>
  )
}

/** Six branches wired to one vault. */
function Banking() {
  const branches = [[70, 82], [70, 220], [70, 358], [490, 82], [490, 220], [490, 358]]
  return (
    <>
      {branches.map(([x, y], index) => {
        const left = x < 280
        return (
          <g key={`${x}${y}`}>
            <Signal order={index} d={`M${left ? x + 44 : x - 44} ${y} H${left ? 156 : 404} V220 H${left ? 184 : 376}`} />
            <path d={`M${x - 42} ${y - 16} L${x} ${y - 38} L${x + 42} ${y - 16} Z`} className={body} />
            <path d={`M${x - 42} ${y + 32} H${x + 42} M${x - 36} ${y + 26} H${x + 36}`} className={base} />
            {[-28, -10, 10, 28].map((dx) => (
              <path key={dx} d={`M${x + dx} ${y - 16} V${y + 26}`} className={base} />
            ))}
            <circle cx={x} cy={y - 24} r={2.5} className={spot} />
          </g>
        )
      })}
      <rect x={184} y={124} width={192} height={192} rx={14} className={body} />
      <path d="M196 156 V178 M196 262 V284 M190 156 H202 M190 178 H202 M190 262 H202 M190 284 H202" className={base} />
      <circle cx={280} cy={220} r={80} className={base} />
      <circle cx={280} cy={220} r={66} strokeDasharray="2 6" className={base} />
      {Array.from({ length: 8 }, (_, index) => (
        <rect key={index} x={275} y={134} width={10} height={16} rx={2} transform={`rotate(${index * 45} 280 220)`} className={body} />
      ))}
      <Draw order={4} className={lit} d="M280 176 A44 44 0 1 1 279.9 176" />
      <path d="M280 192 V248 M252 220 H308 M260 200 L300 240 M300 200 L260 240" className={base} />
      <circle cx={280} cy={220} r={12} className="fill-card stroke-primary" />
      <circle cx={280} cy={220} r={4} className={spot} />
    </>
  )
}

/** An assembly line inside a watched perimeter. */
function Manufacturing() {
  const arm = (x: number) => (
    <g key={x}>
      <path d={`M${x - 16} 250 H${x + 16} V236 H${x - 16} Z M${x} 236 L${x - 14} 198 L${x + 22} 176 L${x + 34} 208`} className={body} />
      <circle cx={x - 14} cy={198} r={4.5} className={body} />
      <circle cx={x + 22} cy={176} r={4.5} className={body} />
      <path d={`M${x + 27} 208 H${x + 41} M${x + 28} 208 V216 M${x + 40} 208 V216`} className={lit} />
    </g>
  )
  return (
    <>
      <rect x={28} y={36} width={504} height={368} rx={4} strokeDasharray="6 6" className={base} />
      {[[28, 36, 1, 1], [532, 36, -1, 1], [28, 404, 1, -1], [532, 404, -1, -1]].map(([x, y, sx, sy]) => (
        <g key={`${x}${y}`}>
          <path d={`M${x} ${y} L${x + 62 * sx} ${y + 14 * sy} M${x} ${y} L${x + 14 * sx} ${y + 62 * sy} M${x + 62 * sx} ${y + 14 * sy} A64 64 0 0 ${sx * sy > 0 ? 1 : 0} ${x + 14 * sx} ${y + 62 * sy}`} className="stroke-primary/45" />
          <circle cx={x} cy={y} r={4} className={spot} />
        </g>
      ))}
      <Draw d="M96 330 V132 L158 96 V132 L220 96 V132 L282 96 V132 L344 96 V132 L406 96 V132 L468 96 V330 Z" />
      {[127, 189, 251, 313, 375, 437].map((x) => (
        <path key={x} d={`M${x} 142 V152`} className={base} />
      ))}
      {[156, 266, 376].map(arm)}
      <Signal d="M112 268 H452" />
      <path d="M112 288 H452 M112 268 A10 10 0 0 0 112 288 M452 268 A10 10 0 0 1 452 288" className={base} />
      {Array.from({ length: 12 }, (_, index) => (
        <circle key={index} cx={122 + index * 29} cy={278} r={4} className={base} />
      ))}
      {[190, 300, 410].map((x, index) => (
        <rect key={x} x={x - 12} y={246} width={24} height={22} rx={2} className={index === 2 ? 'fill-card stroke-primary' : body} />
      ))}
      <path d="M404 257 L408 261 L416 252" className={lit} />
      <path d="M96 330 H468 M140 330 V310 H200 V330 M364 330 V310 H424 V330" className={base} />
      <path d="M200 352 H360 M200 366 H300" className={base} />
      <Node x={176} y={359} />
    </>
  )
}

/** Tanks and columns, a pipeline, and the substation that powers them. */
function Energy() {
  return (
    <>
      <path d="M24 344 H536" className={base} />
      {[[74, 84], [158, 62]].map(([x, h]) => (
        <g key={x}>
          <path d={`M${x - 36} ${344 - h} V344 M${x + 36} ${344 - h} V344`} className={base} />
          <ellipse cx={x} cy={344 - h} rx={36} ry={9} className={body} />
          <path d={`M${x - 36} ${344 - h / 2} A36 9 0 0 0 ${x + 36} ${344 - h / 2}`} className={base} />
        </g>
      ))}
      {[[240, 210], [286, 164]].map(([x, h]) => (
        <g key={x}>
          <path d={`M${x - 13} 344 V${344 - h} A13 13 0 0 1 ${x + 13} ${344 - h} V344`} className={body} />
          {Array.from({ length: Math.floor(h / 28) }, (_, index) => (
            <path key={index} d={`M${x - 13} ${330 - index * 28} H${x + 13}`} className={base} />
          ))}
        </g>
      ))}
      <Draw order={2} d="M240 121 V96 H286 V167" className={lit} />
      <Node x={240} y={96} />
      <path d="M396 344 L424 120 L452 344 M402 296 H446 M408 248 H440 M414 200 H434 M402 296 L440 248 M446 296 L408 248 M408 248 L434 200 M440 248 L414 200" className={base} />
      <path d="M384 152 H464 M392 176 H456 M384 152 V162 M464 152 V162" className={base} />
      <Signal order={2} d="M384 162 C340 196, 320 190, 299 206" />
      <Signal order={3} d="M464 162 C490 186, 512 190, 536 186" />
      <Node x={424} y={120} />
      <Signal d="M24 384 H188 V368 H330 V384 H536" />
      <path d="M24 396 H176 V380 M200 380 H318 V396 H536" className={base} />
      {[110, 260, 430].map((x, index) => {
        const y = index === 1 ? 374 : 390
        return (
          <g key={x}>
            <path d={`M${x - 11} ${y - 8} L${x + 11} ${y + 8} V${y - 8} L${x - 11} ${y + 8} Z`} className={index === 1 ? 'fill-card stroke-primary' : body} />
            <path d={`M${x} ${y} V${y - 18} M${x - 7} ${y - 18} H${x + 7}`} className={index === 1 ? lit : base} />
          </g>
        )
      })}
      <path d="M60 60 H188 V112 H60 Z" className={body} />
      <Draw order={5} className={lit} d="M70 92 H92 L102 74 L114 102 L124 84 H178" />
      <path d="M124 112 V251" strokeDasharray="2 5" className={base} />
    </>
  )
}

/** One corridor: stations, trains and the zones that watch them. */
function Transport() {
  const stations = [[92, 312], [212, 252], [348, 184], [468, 124]]
  return (
    <>
      {[0, 1, 2].map((index) => (
        <Draw key={index} order={index} d={`M${28 + index * 26} ${392} L${480 + index * 26} ${166 + index * 0}`} className={index === 1 ? 'stroke-primary/50' : base} />
      ))}
      {Array.from({ length: 21 }, (_, index) => {
        const x = 36 + index * 22
        const y = 388 - index * 11
        return <path key={index} d={`M${x} ${y} L${x + 52} ${y}`} className={base} />
      })}
      <Signal d="M92 312 C140 288, 164 276, 212 252 S300 208, 348 184 S430 144, 468 124" />
      {stations.map(([x, y], index) => (
        <g key={x}>
          <path d={`M${x - 34} ${y - 36} L${x} ${y - 53} L${x + 34} ${y - 36} M${x - 24} ${y - 41} V${y - 10} M${x + 24} ${y - 41} V${y - 10} M${x - 34} ${y - 10} H${x + 34}`} className={base} />
          <circle cx={x} cy={y} r={8} className="fill-card stroke-primary" />
          <circle cx={x} cy={y} r={3} className={spot} />
          <path d={`M${x} ${y - 53} V${72 + index * 0}`} strokeDasharray="2 5" className={base} />
          <rect x={x - 26} y={44} width={52} height={28} rx={4} className={body} />
          <path d={`M${x - 16} 54 H${x + 16} M${x - 16} 62 H${x + 4}`} className={index === 2 ? lit : base} />
        </g>
      ))}
      <path d="M66 44 V30 H494 V44" className={base} />
      <circle cx={280} cy={30} r={3.5} className={spot} />
      {[0, 1, 2].map((index) => (
        <g key={index} transform={`translate(${222 + index * 58} ${336 - index * 29})`}>
          <path d="M0 0 L50 -25 V-49 L0 -24 Z M0 -24 L16 -32 L66 -57 L50 -49 M50 -25 L66 -33 V-57" className={index === 2 ? 'fill-card stroke-primary' : body} />
          <path d="M8 -20 V-10 L20 -16 V-26 Z M28 -30 V-20 L40 -26 V-36 Z" className={index === 2 ? lit : base} />
        </g>
      ))}
    </>
  )
}

/** Campuses around one shared school view: every building reports to the clock tower. */
function Education() {
  const campuses = [[86, 96], [280, 66], [474, 96], [86, 372], [280, 396], [474, 372]]
  const links = [
    'M126 96 H168 V196', 'M280 90 V118', 'M434 96 H392 V196',
    'M126 372 H168 V284', 'M280 372 V312', 'M434 372 H392 V284',
  ]
  return (
    <>
      {links.map((d, index) => (
        <Signal key={d} d={d} order={index} />
      ))}
      {campuses.map(([x, y]) => (
        <g key={`${x}${y}`}>
          <path d={`M${x - 40} ${y + 24} V${y - 6} H${x - 14} V${y - 16} L${x} ${y - 28} L${x + 14} ${y - 16} V${y - 6} H${x + 40} V${y + 24} Z`} className={body} />
          <path d={`M${x - 5} ${y + 24} V${y + 10} H${x + 5} V${y + 24} M${x - 32} ${y + 4} H${x - 20} M${x + 20} ${y + 4} H${x + 32} M${x - 32} ${y + 13} H${x - 20} M${x + 20} ${y + 13} H${x + 32}`} className={base} />
          <circle cx={x} cy={y - 10} r={2.5} className={spot} />
        </g>
      ))}
      <path d="M128 284 V196 H240 V164 L280 130 L320 164 V196 H432 V284 Z" className={body} />
      <path d="M112 284 H448 M104 296 H456 M240 196 V284 M320 196 V284 M128 208 H240 M320 208 H432" className={base} />
      {[142, 166, 190, 214, 334, 358, 382, 406].map((x) => (
        <path key={x} d={`M${x} 220 H${x + 12} V236 H${x} Z M${x} 250 H${x + 12} V266 H${x} Z`} className={base} />
      ))}
      <path d="M264 284 V244 A16 16 0 0 1 296 244 V284 M280 228 V284" className={base} />
      <Draw order={4} className={lit} d="M280 162 A20 20 0 1 1 279.9 162" />
      <path d="M280 170 V182 L289 187" className={lit} />
      <circle cx={280} cy={182} r={2.5} className={spot} />
    </>
  )
}

const drawings: Record<string, () => React.JSX.Element> = { Banking, Manufacturing, Energy, Transport, Education }

export function ResultsArt({ sector }: { sector: string }) {
  const Drawing = drawings[sector]
  return (
    <svg aria-hidden viewBox="0 0 560 440" fill="none" strokeWidth={1} className="h-full w-full">
      <Drawing />
    </svg>
  )
}
