'use client'

import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

import { control } from '@/components/site/form-fields'
import { dialCodes, homeCode, tidyPhone } from '@/lib/phone'
import { cn } from '@/lib/utils'

/**
 * Country code, then up to 10 digits. Together they take one cell of a form's grid. `wide` gives each of them a cell
 * once the `@container` form has two columns.
 */
export function PhoneField({ error, wide, required }: { error?: string; wide?: boolean; required?: boolean }) {
  const [{ code, digits }, setPhone] = useState({ code: homeCode, digits: '' })
  const country = dialCodes.find((dial) => dial.code === code)?.country

  return (
    <div className={cn('grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-2', wide && '@[31rem]:col-span-2 @[31rem]:grid-cols-2 @[31rem]:gap-x-5')}>
      <div className="min-w-0">
        <label htmlFor="phoneCode" className="mb-2 block text-sm font-semibold">
          <span className="sr-only">Country code</span>
          <span aria-hidden className={cn(wide && '@[31rem]:hidden')}>Code</span>
          {wide && <span aria-hidden className="hidden @[31rem]:inline">Country code</span>}
        </label>
        {/* The list names each country; closed, there is room for the code. So the real select lies unseen over a short label. */}
        <div className="relative rounded-full has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
          <span aria-hidden className={cn(control, 'flex items-center justify-between gap-1 px-4', wide && '@[31rem]:px-5')}>
            <span className="truncate tabular-nums">
              {wide && <span className="hidden @[31rem]:inline">{country} </span>}
              {code}
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
          </span>
          <select
            id="phoneCode"
            name="phoneCode"
            autoComplete="tel-country-code"
            value={code}
            onChange={(event) => setPhone({ code: event.target.value, digits })}
            className="absolute inset-0 size-full cursor-pointer appearance-none text-base opacity-0"
          >
            {dialCodes.map((dial) => (
              <option key={dial.code} value={dial.code} className="bg-popover text-foreground">
                {dial.country} ({dial.code})
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="min-w-0">
        <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
          Phone{!required && <span className="font-normal text-subtle-foreground"> (optional)</span>}
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required={required}
          inputMode="numeric"
          autoComplete="tel-national"
          value={digits}
          onChange={(event) => setPhone(tidyPhone(event.target.value, code, digits))}
          placeholder={code === homeCode ? '10 digits' : 'Up to 10'}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'phone-error' : undefined}
          className={cn(control, 'px-4 tabular-nums', wide && '@[31rem]:px-5')}
        />
      </div>
      {error && (
        <p id="phone-error" className={cn('col-span-2 mt-2 text-sm text-critical', wide && '@[31rem]:col-span-1 @[31rem]:col-start-2')}>
          {error}
        </p>
      )}
    </div>
  )
}
