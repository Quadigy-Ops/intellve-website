'use client'

import { startTransition, useActionState, useEffect, useRef, useState } from 'react'

import type { EnquiryKind, EnquiryState } from '@/lib/enquiries'
import { submitEnquiry } from '@/lib/submit-enquiry'
import { useHash } from '@/lib/use-hash'

/** What every enquiry form shares: sending, moving focus to the result, and opening with a type chosen by the link that led here (`anchors`: #fragment to type). */
export function useEnquiry(kind: EnquiryKind, anchors: Record<string, string> = {}) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry.bind(null, kind), { status: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)
  const sentRef = useRef<HTMLParagraphElement>(null)
  const linked = anchors[useHash()]
  const [picked, setPicked] = useState('')

  const pick = (value: string) => {
    setPicked(value)
    // Drops the fragment, so this choice wins and following the same link again still works.
    if (linked) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    }
  }

  // Submitting by hand stops React clearing the fields when there are errors.
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    startTransition(() => action(data))
  }

  useEffect(() => {
    if (state.status === 'sent') sentRef.current?.focus()
    if (state.errors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid]')?.focus()
  }, [state])

  return { state, errors: state.errors ?? {}, pending, type: linked ?? picked, pick, sentRef, form: { ref: formRef, action, onSubmit, noValidate: true } }
}
