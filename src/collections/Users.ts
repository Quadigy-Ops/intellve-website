import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminOrSelf } from './access'

// Nobody can delete their own account or change their own role, so there is always an administrator left.
export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'role', 'createdAt'],
  },
  auth: true,
  access: {
    create: isAdmin,
    read: isAdminOrSelf,
    update: isAdminOrSelf,
    delete: ({ req }) => isAdmin({ req }) && { id: { not_equals: req.user?.id } },
    unlock: isAdmin,
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Administrator', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Marketing', value: 'marketing' },
        { label: 'HR', value: 'hr' },
      ],
      admin: {
        description: 'Editor: content only. Marketing: content, and can view and export enquiries and demo requests. HR: can only view and export career enquiries. Administrator: everything, including deleting enquiries and managing accounts.',
      },
      access: {
        create: isAdmin,
        update: ({ req, id }) => isAdmin({ req }) && String(id) !== String(req.user?.id),
      },
      hooks: {
        beforeChange: [
          // The account that sets up an empty database has to be an administrator.
          async ({ operation, req, value }) => {
            if (operation !== 'create') return value
            const { totalDocs } = await req.payload.count({ collection: 'users', req })
            return totalDocs === 0 ? 'admin' : value
          },
        ],
      },
    },
  ],
  versions: false,
}
