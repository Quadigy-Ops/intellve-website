import type { CollectionConfig, Field } from 'payload'

import { emailSent } from './emailSent'

// Admin shows an optional field only when the visitor filled it in.
const optional = (name: string): Field => ({
  name,
  type: 'text',
  admin: { condition: (data) => Boolean(data?.[name]) },
})

// Everything sent from /contact, /partners and /platform/integrations. Written only by the server
// action (Local API); the public REST and GraphQL APIs cannot create or read them.
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  admin: {
    useAsTitle: 'company',
    defaultColumns: ['type', 'company', 'name', 'email', 'emailSent', 'createdAt'],
  },
  access: {
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'type', type: 'text', required: true, index: true },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'company', type: 'text', required: true },
    ...['phone', 'role', 'industry', 'sites', 'hubs', 'brands', 'partnerType', 'country', 'systemType', 'brand', 'model', 'devices'].map(optional),
    { name: 'message', type: 'textarea' },
    emailSent,
  ],
}
