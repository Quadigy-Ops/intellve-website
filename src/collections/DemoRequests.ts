import type { CollectionConfig } from 'payload'

import { emailSent } from './emailSent'

// Leads from /request-a-demo. Written only by the server action (Local API);
// the public REST and GraphQL APIs cannot create or read them.
export const DemoRequests: CollectionConfig = {
  slug: 'demo-requests',
  admin: {
    useAsTitle: 'company',
    defaultColumns: ['company', 'name', 'email', 'emailSent', 'createdAt'],
  },
  access: {
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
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
  ],
}
