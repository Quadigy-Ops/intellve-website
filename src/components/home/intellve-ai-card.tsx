'use client'

import { motion } from 'motion/react'

import { draw } from '@/lib/motion-presets'

const inputs = Array.from({ length: 8 }, (_, index) => 12 + index * 18)

/** Eight Hubs, one engine. IntellveAI is not shipping yet, so this card has no action. */
export function IntellveAiCard({
  text = 'An engine that will connect events across every Hub to surface patterns and early warnings.',
}: {
  text?: string
}) {
  return (
    <div className="mt-4 flex items-center justify-between gap-10 overflow-hidden rounded-lg edge-gradient p-5">
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 className="text-h3 text-ai-text">IntellveAI</h3>
          <span className="rounded-full border border-ai-text/40 bg-ai/15 px-2.5 py-0.5 font-heading text-xs font-semibold text-ai-text">
            Coming soon
          </span>
        </div>
        <p className="mt-2 max-w-[80ch] text-base text-muted-foreground">{text}</p>
      </div>
      <motion.svg
        aria-hidden
        viewBox="0 0 400 150"
        className="h-16 w-[10.75rem] shrink-0 max-md:hidden"
        fill="none"
        // Drawn at 43% size, so this is 1px on screen.
        strokeWidth={2.33}
        initial="hidden"
        whileInView="drawn"
        viewport={{ once: true, amount: 0.6 }}
      >
        {inputs.map((y, index) => (
          <g key={y}>
            <motion.path
              d={`M12 ${y} C 150 ${y}, 170 75, 290 75`}
              className="stroke-ai-text/50"
              variants={{ hidden: { pathLength: 0 }, drawn: { pathLength: 1 } }}
              transition={draw(index)}
            />
            <circle cx={8} cy={y} r={4} className="fill-primary" />
          </g>
        ))}
        <path d="M290 75 H390" className="stroke-ai-text" />
        <circle cx={290} cy={75} r={15} className="fill-card stroke-ai-text" />
        <circle cx={290} cy={75} r={6} className="fill-ai-text" />
      </motion.svg>
    </div>
  )
}
