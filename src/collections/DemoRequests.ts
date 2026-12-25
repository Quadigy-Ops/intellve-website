import type { CollectionConfig } from 'payload'

import { canReadEnquiries, isAdmin } from './access'
import { emailSent } from './emailSent'
import { exportButton, exportCsv } from './exportCsv'
import { submissionDetails } from './submissionDetails'

// Leads from /request-a-demo. Written only by the server action (Local API);
// the public REST and GraphQL APIs cannot create or read them.
export const DemoRequests: CollectionConfig = {
  slug: 'demo-requests',
  admin: {
    useAsTitle: 'company',
    defaultColumns: ['company', 'name', 'email', 'emailSent', 'createdAt'],
    components: { beforeListTable: [exportButton] },
  },
  access: {
    create: () => false,
    read: canReadEnquiries,
    update: isAdmin,
    delete: isAdmin,
  },
  endpoints: [exportCsv('demo-requests')],
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'company', type: 'text', required: true },
    { name: 'phone', type: 'text' },
    { name: 'role', type: 'text' },
    { name: 'industry', type: 'text' },
    { name: 'sites', type: 'number' },
    { name: 'hubs', type: 'text', hasMany: true },
    { name: 'brands', type: 'text' },
    { name: 'message', type: 'textarea' },
    emailSent,
    ...submissionDetails,
  ],
}
