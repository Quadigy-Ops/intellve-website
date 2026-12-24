'use client'

import Image from 'next/image'
import { startTransition, useActionState, useEffect, useRef, useState } from 'react'

import { Field, Honeypot, Select, TextArea } from '@/components/site/form-fields'
import { PhoneField } from '@/components/site/phone-field'
import { PrimaryCta, TextLink } from '@/components/ui/intellve-ui'
import { industries } from '@/lib/navigation'

import { requestDemo, type DemoState } from './actions'
import { HubPicker } from './hub-picker'

export const roleOptions = ['Security Head', 'CFO / COO', 'IT / Facilities', 'Other']
export const hubOptions = [
  'WatchHub',
  'AlarmHub',
  'ControlHub',
  'BroadcastHub',
  'VaultHub',
  'InsightHub',
  'PulseHub',
  'AssetHub',
  'Not sure yet',
]

/** The MonitoringHub emblem on a small dark tile, so the form is plainly about the product. */
function Emblem() {
  return (
    <span className="grid size-12 shrink-0 sm:size-14 place-items-center rounded-md border border-border bg-background">
      <Image src="/monitoringhub/mark.png" alt="" width={36} height={19} />
    </span>
  )
}

const pair = 'grid gap-5 @lg:grid-cols-2'

export function DemoForm() {
  const [state, action, pending] = useActionState<DemoState, FormData>(requestDemo, {
    status: 'idle',
  })
  // Fields changed since the last try. Their errors go away at once, not on the next send.
  const [edited, setEdited] = useState<string[]>([])
  const [email, setEmail] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const sentRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (state.status === 'sent') sentRef.current?.focus()
    if (state.errors) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    }
  }, [state])

  if (state.status === 'sent') {
    return (
      <div>
        <Emblem />
        <h2 ref={sentRef} tabIndex={-1} className="mt-6 text-h2 outline-none">
          Thank You.
        </h2>
        <p className="mt-4 max-w-[48ch] text-body-lg text-muted-foreground">
          We’ve received your request and will be in touch to arrange your demo.
        </p>
        {email && (
          <p className="mt-8 border-t border-border pt-5 text-muted-foreground">
            The email address you gave us: <span className="font-medium break-words text-foreground">{email}</span>
          </p>
        )}
      </div>
    )
  }

  const error = (name: keyof NonNullable<DemoState['errors']>) => (edited.includes(name) ? undefined : state.errors?.[name])
  const unresolved = !state.errors || error('name') || error('email') || error('company') || error('phone')

  return (
    <form
      ref={formRef}
      action={action}
      // Submitting by hand stops React clearing the fields when there are errors.
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setEdited([])
        setEmail(String(data.get('email') ?? '').trim())
        startTransition(() => action(data))
      }}
      onChange={({ target }) => {
        const { name } = target as unknown as HTMLInputElement
        if (state.errors && !edited.includes(name)) setEdited([...edited, name])
      }}
      noValidate
      className="@container"
    >
      <div className="flex items-center gap-3.5 sm:gap-5">
        <Emblem />
        <h2 className="text-xl font-semibold sm:text-2xl">MonitoringHub Demo.</h2>
      </div>
      <p className="mt-4 text-base text-muted-foreground">
        We only need your name, work email and company. The rest helps us prepare.
      </p>

      <div className={`mt-7 ${pair}`}>
        <Field label="Full name" name="name" autoComplete="name" required error={error('name')} />
        <Field label="Company" name="company" autoComplete="organization" required error={error('company')} />
        <Field label="Work email" name="email" type="email" autoComplete="email" required error={error('email')} />
        <PhoneField error={edited.includes('phoneCode') ? undefined : error('phone')} />
      </div>

      <div className="mt-8 border-t border-border pt-7">
        <HubPicker />
      </div>

      <div className="mt-8 border-t border-border pt-7">
        <h3 className="mb-4 text-lg font-semibold">Your role and sites</h3>
        <div className={pair}>
          <Select label="Your role" name="role" options={roleOptions} />
          <Select label="Industry" name="industry" options={[...industries.map((i) => i.label), 'Other']} />
          <Field label="Number of sites" name="sites" type="number" min={1} inputMode="numeric" />
          <Field label="Camera and alarm brands" name="brands" />
          <TextArea label="Message" name="message" placeholder="Anything you’d like the demo to cover" className="@lg:col-span-2" />
        </div>
      </div>
      <Honeypot />

      <div className="mt-7">
        {state.status === 'error' && unresolved && (
          <p role="alert" className="mb-4 text-critical">
            {state.message}
          </p>
        )}
        <PrimaryCta type="submit" disabled={pending}>
          {pending ? 'Sending…' : 'Send My Request'}
        </PrimaryCta>
        <p className="mt-4 text-sm text-subtle-foreground">
          We use these details to arrange your demo. See our{' '}
          <TextLink href="/privacy-policy">
            Privacy Policy
          </TextLink>
          .
        </p>
      </div>
    </form>
  )
}
