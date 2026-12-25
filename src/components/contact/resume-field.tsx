'use client'

import { useState } from 'react'

import type { EnquiryState } from '@/lib/enquiries'
import { looksLikeResume, resumeError } from '@/lib/resume-rules'
import { cn } from '@/lib/utils'

import { control } from '../site/form-fields'

/** The resume on a job application. A file that can't be sent is named at once, and choosing another clears the last answer. */
export function ResumeField({ answer }: { answer: EnquiryState }) {
  const [problem, setProblem] = useState<string>()
  const [answered, setAnswered] = useState<EnquiryState>()
  const error = problem ?? (answered === answer ? undefined : answer.errors?.resume)
  return (
    <div>
      <label htmlFor="resume" className="mb-2 block text-sm font-semibold">
        Upload your resume
        <span className="font-normal text-subtle-foreground"> (optional)</span>
      </label>
      <input
        id="resume"
        name="resume"
        type="file"
        accept=".pdf,.docx"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? 'resume-error resume-help' : 'resume-help'}
        onChange={({ target }) => {
          const file = target.files?.[0]
          setProblem(file && !looksLikeResume(file) ? resumeError : undefined)
          setAnswered(answer)
        }}
        className={cn(control, 'cursor-pointer py-1.5 pr-5 pl-1.5 text-sm file:mr-4 file:h-8.5 file:cursor-pointer file:rounded-full file:bg-accent file:px-4 file:font-semibold file:text-foreground')}
      />
      {error && (
        <p id="resume-error" className="mt-2 text-sm text-critical">
          {error}
        </p>
      )}
      <p id="resume-help" className="mt-2 text-sm text-subtle-foreground">
        PDF or DOCX, up to 5 MB. Your resume is kept for up to 365 days - or email it to hr@intellve.com.
      </p>
    </div>
  )
}
