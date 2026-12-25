import type { CollectionConfig } from 'payload'

import { canReadCareers, isAdmin } from './access'
import { emailSent } from './emailSent'
import { exportButton, exportCsv } from './exportCsv'
import { resumeDownload } from './resumeDownload'
import { submissionDetails } from './submissionDetails'

// Sent from /contact with "Careers" chosen, and kept apart from sales leads because it goes to HR. Written only by the
// server action (Local API); the public REST and GraphQL APIs cannot create or read them.
export const CareerEnquiries: CollectionConfig = {
  slug: 'career-enquiries',
  labels: { singular: 'Career enquiry', plural: 'Career enquiries' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'phone', 'emailSent', 'createdAt'],
    components: { beforeListTable: [exportButton] },
  },
  access: {
    create: () => false,
    read: canReadCareers,
    update: isAdmin,
    delete: isAdmin,
  },
  endpoints: [exportCsv('career-enquiries'), resumeDownload],
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    // No longer asked for. Kept, unseen, for the first applications, which have it.
    { name: 'company', type: 'text', hidden: true },
    { name: 'message', type: 'textarea' },
    // The file itself is in a private Blob store (`src/lib/resume.ts`), which deletes it after a year. The rest of the application stays.
    { name: 'resumeFilename', label: 'Resume', type: 'text', admin: { readOnly: true, components: { Field: '/components/admin/resume#Resume' } } },
    { name: 'resumeExpiresAt', label: 'Resume kept until', type: 'date', admin: { readOnly: true, position: 'sidebar', condition: (data) => Boolean(data?.resumeFilename) } },
    { name: 'resumePathname', type: 'text', hidden: true },
    emailSent,
    ...submissionDetails,
  ],
}
