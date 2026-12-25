'use client'

import { useRouter } from 'next/navigation'
import { startTransition, useActionState, useEffect, useRef, useState } from 'react'

import { notSent, type EnquiryState } from '@/lib/enquiries'
import { chosenResume, looksLikeResume, resumeError } from '@/lib/resume-rules'
import { addVisit, track, type FormName } from '@/lib/tracking'

type Sent = EnquiryState & { form?: FormName }
const idle: Sent = { status: 'idle' }

/**
 * Sends a form to its server action, tells Tag Manager and opens the thank-you page. If the connection drops, the form stays
 * as it was filled in and says it wasn't sent.
 * Give it the same `submit` on every render. A `.bind()` made while rendering never settles when the form is sent
 * without JavaScript, and hangs the server.
 */
export function useSend(submit: (previous: EnquiryState, form: FormData) => Promise<EnquiryState>, name: FormName | ((form: FormData) => FormName)) {
  const router = useRouter()
  // Without JavaScript the browser posts the form to `action` itself, and `posted` is the answer.
  const [posted, action] = useActionState<EnquiryState, FormData>(submit, idle)
  const [state, send, sending] = useActionState<Sent, FormData>(async (previous, form) => {
    const resume = chosenResume(form)
    if (resume && !looksLikeResume(resume)) return { status: 'error', message: 'Check the highlighted fields.', errors: { resume: resumeError } }
    addVisit(form)
    try {
      const answer = await submit(previous, form)
      return answer.status === 'sent' ? { ...answer, form: typeof name === 'function' ? name(form) : name } : answer
    } catch {
      return { status: 'error', message: notSent }
    }
  }, posted)

  // The form keeps saying "Sending…" until the next page replaces it. It thanks the visitor itself only if that page never opens.
  const told = useRef<Sent>(null)
  const [stayed, setStayed] = useState(false)
  useEffect(() => {
    if (!state.form) return
    if (told.current !== state) {
      told.current = state
      track({ event: 'form_submit', form_name: state.form })
      router.push(state.form === 'careers' ? '/application-received' : `/thank-you/?form=${state.form}`)
    }
    const timer = setTimeout(() => setStayed(true), 10_000)
    return () => clearTimeout(timer)
  }, [state, router])
  const leaving = Boolean(state.form) && !stayed

  // Submitting by hand stops React clearing the fields when there are errors.
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    startTransition(() => send(data))
  }

  return { state: leaving ? idle : state, pending: sending || leaving, action, onSubmit }
}
