'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

import { IconButton } from '@/components/ui/intellve-ui'

/** Copies a phone number or address, for people whose computer opens neither a dialler nor a mail app. */
export function CopyButton({ text, name }: { text: string; name: string }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])
  const Icon = copied ? Check : Copy
  return (
    <span className="flex items-center gap-3">
      <IconButton aria-label={`Copy ${name}`} onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true), () => {})}>
        <Icon aria-hidden className="size-4.5" />
      </IconButton>
      <span role="status" className="text-sm max-sm:sr-only">
        {copied && 'Copied'}
      </span>
    </span>
  )
}
