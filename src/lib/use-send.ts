'use client'

import { startTransition, useActionState } from 'react'

import { notSent, type EnquiryState } from '@/lib/enquiries'

/**
 * Sends a form to its server action. If the connection drops, the form stays as it was filled in and says it wasn't sent.
 * Give it the same `submit` on every render. A `.bind()` made while rendering never settles when the form is sent
 * without JavaScript, and hangs the server.
 */
export function useSend(submit: (previous: EnquiryState, form: FormData) => Promise<EnquiryState>) {
  // Without JavaScript the browser posts the form to `action` itself, and `posted` is the answer.
  const [posted, action] = useActionState<EnquiryState, FormData>(submit, { status: 'idle' })
  const [state, send, pending] = useActionState<EnquiryState, FormData>(async (previous, form) => {
    try {
      return await submit(previous, form)
    } catch {
      return { status: 'error', message: notSent }
    }
  }, posted)

  // Submitting by hand stops React clearing the fields when there are errors.
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    startTransition(() => send(data))
  }

  return { state, pending, action, onSubmit }
}
