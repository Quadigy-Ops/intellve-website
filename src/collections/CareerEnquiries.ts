import type { CollectionConfig } from 'payload'

import { canReadCareers, isAdmin } from './access'
import { emailSent } from './emailSent'
import { exportButton, exportCsv } from './exportCsv'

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
  endpoints: [exportCsv('career-enquiries')],
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'company', type: 'text' },
    { name: 'message', type: 'textarea' },
    emailSent,
  ],
}
