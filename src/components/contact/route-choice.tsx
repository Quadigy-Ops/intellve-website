'use client'

import { motion } from 'motion/react'

import { contactRoutes } from '@/lib/enquiries'
import { spring } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

/** What the enquiry is about: six radio buttons drawn as the cells of one ruled panel. The highlight glides to the chosen one. */
export function RouteChoice({ value, onChange, error, className }: { value: string; onChange: (value: string) => void; error?: string; className?: string }) {
  return (
    <fieldset aria-describedby={error ? 'type-error' : undefined} className={cn('min-w-0', className)}>
      <legend className="mb-3 text-sm font-semibold">Enquiry type</legend>
      <div className={cn('grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:max-xl:grid-cols-1', error && 'border-destructive')}>
        {contactRoutes.map(({ type, text }, index) => (
          <label
            key={type}
            className="group relative isolate grid cursor-pointer grid-cols-[1fr_auto] content-start gap-x-4 bg-card px-5 py-4 transition-colors duration-300 hover:bg-raised has-focus-visible:z-10 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring sm:py-5 lg:max-xl:py-4"
          >
            {value === type && <motion.span layoutId="contact-route" aria-hidden transition={spring} className="absolute inset-0 -z-10 border-t border-primary bg-primary/10 glow-edge" />}
            <span className="font-heading text-lg leading-snug font-semibold">{type}</span>
            <input
              type="radio"
              name="type"
              value={type}
              required
              checked={value === type}
              onChange={() => onChange(type)}
              // The form moves focus here when nothing was chosen.
              data-invalid={(error && index === 0) || undefined}
              aria-describedby={`route-${index}`}
              className="mt-1 size-4 cursor-pointer appearance-none rounded-full border border-input bg-background outline-none checked:border-[5px] checked:border-primary"
            />
            <span id={`route-${index}`} className="col-span-2 mt-1 text-[0.9375rem] leading-normal text-pretty text-muted-foreground">
              {text}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id="type-error" className="mt-2 text-sm text-critical">
          {error}
        </p>
      )}
    </fieldset>
  )
}
