'use client'

import { useEffect, useRef, useState } from 'react'

import type { EnquiryKind } from '@/lib/enquiries'
import { submitEnquiry } from '@/lib/submit-enquiry'
import { useHash } from '@/lib/use-hash'
import type { FormName } from '@/lib/tracking'
import { useSend } from '@/lib/use-send'

// Bound once, here. See `useSend`.
const submit = {
  contact: submitEnquiry.bind(null, 'contact'),
  partner: submitEnquiry.bind(null, 'partner'),
  integration: submitEnquiry.bind(null, 'integration'),
}

const names = {
  contact: (form: FormData): FormName => (form.get('type') === 'Careers' ? 'careers' : 'contact_us'),
  partner: 'partner',
  integration: 'integration',
} as const

/** What every enquiry form shares: sending, moving focus to the result, and opening with a type chosen by the link that led here (`anchors`: #fragment to type). */
export function useEnquiry(kind: EnquiryKind, anchors: Record<string, string> = {}) {
  const { state, pending, action, onSubmit } = useSend(submit[kind], names[kind])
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

  useEffect(() => {
    if (state.status === 'sent') sentRef.current?.focus()
    if (state.errors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid]')?.focus()
  }, [state])

  return { state, errors: state.errors ?? {}, pending, type: linked ?? picked, pick, sentRef, form: { ref: formRef, action, onSubmit, noValidate: true } }
}
