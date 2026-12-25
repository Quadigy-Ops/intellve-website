import type { CollectionConfig } from 'payload'

import { isAdmin } from './access'
import { emailSent } from './emailSent'

// Sent from /contact with "Careers" chosen, and kept apart from sales leads because it goes to HR. Written only by the
// server action (Local API); the public REST and GraphQL APIs cannot create or read them.
export const CareerEnquiries: CollectionConfig = {
  slug: 'career-enquiries',
  labels: { singular: 'Career enquiry', plural: 'Career enquiries' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'phone', 'emailSent', 'createdAt'],
  },
  access: {
    create: () => false,
    read: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'company', type: 'text' },
    { name: 'message', type: 'textarea' },
    emailSent,
  ],
}
