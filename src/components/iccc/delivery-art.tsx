'use client'

import { motion } from 'motion/react'

const stations = Array.from({ length: 45 }, (_, index) => [28 + (index % 9) * 47, 25 + Math.floor(index / 9) * 43 + (index % 2) * 12])

const fence = 'M40 150 L70 60 L190 26 L330 40 L392 92 L364 172 L236 196 L104 190 Z'
const posts = [[40, 150], [70, 60], [190, 26], [330, 40], [392, 92], [364, 172], [236, 196], [104, 190]]

/** A refinery perimeter with two command centres that back each other up. */
export function PerimeterArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 432 222" fill="none" strokeWidth={1} className={className}>
      <path d="M150 140 V96 H172 V140 M182 140 V80 H196 V140 M206 140 V104 H250 V140 M134 140 H296 M262 140 V112 H284 V140 M189 80 V64" className="stroke-line-strong" />
      <motion.path
        d={fence}
        className="stroke-primary"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      />
      {posts.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={3} className="fill-card stroke-primary" />
      ))}
      <path d="M112 118 H320" strokeDasharray="3 5" className="stroke-primary" />
      {[112, 320].map((x) => (
        <g key={x}>
          <circle cx={x} cy={118} r={15} className="fill-card stroke-primary" />
          <circle cx={x} cy={118} r={4} className="fill-primary" />
        </g>
      ))}
    </svg>
  )
}

/** Forty-five gas stations along one pipeline network. */
export function PipelineArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 432 222" fill="none" strokeWidth={1} className={className}>
      {[0, 1, 2, 3, 4].map((row) => (
        <motion.path
          key={row}
          d={`M${stations.slice(row * 9, row * 9 + 9).join(' L')}`}
          className={row === 2 ? 'stroke-primary' : 'stroke-line-strong'}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: row * 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
      <path d={`M${[4, 13, 22, 31, 40].map((index) => stations[index]).join(' L')}`} className="stroke-primary" />
      {stations.map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r={index === 22 ? 7 : 3.5} className={index === 22 ? 'fill-primary' : 'fill-card stroke-primary'} />
      ))}
    </svg>
  )
}
