import type { CollectionConfig } from 'payload'

import { canEditContent } from './access'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { hidden: ({ user }) => user?.role === 'hr' },
  access: {
    read: () => true,
    create: canEditContent,
    update: canEditContent,
    delete: canEditContent,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
}
