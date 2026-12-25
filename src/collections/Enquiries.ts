import type { CollectionConfig, Field } from 'payload'

import { canReadEnquiries, isAdmin } from './access'
import { emailSent } from './emailSent'
import { exportButton, exportCsv } from './exportCsv'
import { submissionDetails } from './submissionDetails'

// Admin shows an optional field only when the visitor filled it in.
const optional = (name: string): Field => ({
  name,
  type: 'text',
  admin: { condition: (data) => Boolean(data?.[name]) },
})

// Everything sent from /contact, /partners and /platform/integrations, except careers (`CareerEnquiries.ts`). Written only by the server
// action (Local API); the public REST and GraphQL APIs cannot create or read them.
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  admin: {
    useAsTitle: 'company',
    defaultColumns: ['type', 'company', 'name', 'email', 'emailSent', 'createdAt'],
    components: { beforeListTable: [exportButton] },
  },
  access: {
    create: () => false,
    read: canReadEnquiries,
    update: isAdmin,
    delete: isAdmin,
  },
  endpoints: [exportCsv('enquiries')],
  fields: [
    { name: 'type', type: 'text', required: true, index: true },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'company', type: 'text', required: true },
    // Partner applications gave a country until they were asked for a territory. The first ones still have it.
    ...['phone', 'role', 'industry', 'sites', 'hubs', 'brands', 'partnerType', 'territory', 'country', 'systemType', 'brand', 'model', 'devices'].map(optional),
    { name: 'message', type: 'textarea' },
    emailSent,
    ...submissionDetails,
  ],
}
