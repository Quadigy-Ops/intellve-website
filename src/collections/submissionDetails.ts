import type { Field } from 'payload'

const labels = {
  submittedAtIst: 'Submitted',
  locationLabel: 'Location (approximate, from IP)',
  cameFrom: 'Came from',
  formPage: 'Form page',
}

/** When, roughly where and from which page a form was sent. Set by `submissionDetails` in `src/lib/submission-details.ts`. */
export const submissionDetails = Object.entries(labels).map(([name, label]): Field => ({ name, label, type: 'text', admin: { readOnly: true, position: 'sidebar' } }))
