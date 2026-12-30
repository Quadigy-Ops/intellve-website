'use client'

import { useRef, useSyncExternalStore } from 'react'

import { ConsentBox } from '@/components/site/form-fields'
import { PrimaryCta } from '@/components/ui/intellve-ui'
import type { ConsentPurpose } from '@/lib/enquiries'
import { cn } from '@/lib/utils'

type Props = {
  purpose: ConsentPurpose
  consentError?: string
  error?: string
  pending: boolean
  className?: string
  boxClassName?: string
  children: string
}

/** The end of every form that takes personal details: consent, what went wrong and the button. A new purpose clears the tick. */
export function SendRow(props: Props) {
  return <Row key={props.purpose} {...props} />
}

function Row({ purpose, consentError, error, pending, className, boxClassName, children }: Props) {
  const row = useRef<HTMLDivElement>(null)
  // Read from the box itself, because a browser can tick it again after a reload or Back without telling React.
  // The server sends the button switched on: without JavaScript nothing could switch it on later, and the server checks consent too.
  const agreed = useSyncExternalStore(
    (changed) => {
      const element = row.current
      element?.addEventListener('change', changed)
      window.addEventListener('pageshow', changed)
      return () => {
        element?.removeEventListener('change', changed)
        window.removeEventListener('pageshow', changed)
      }
    },
    () => row.current?.querySelector<HTMLInputElement>('[name="consent"]')?.checked ?? false,
    () => true,
  )

  return (
    <div ref={row} className={className}>
      <ConsentBox purpose={purpose} error={consentError} className={cn('mb-5', boxClassName)} />
      {error && (
        <p role="alert" className="mb-4 text-critical">
          {error}
        </p>
      )}
      <PrimaryCta type="submit" disabled={pending || !agreed} showArrow={!pending}>
        {pending ? 'Sending…' : children}
      </PrimaryCta>
    </div>
  )
}
