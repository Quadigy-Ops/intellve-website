import type { PayloadRequest } from 'payload'

import type { User } from '@/payload-types'

type Request = { req: PayloadRequest }

const only = (...roles: User['role'][]) => ({ req }: Request) => Boolean(req.user && roles.includes(req.user.role))

// The roles are set in `Users.ts`. Payload's own rule lets anyone signed in change anything, so every collection says who may.
export const isAdmin = only('admin')
/** Content: media, and the Resources collections. */
export const canEditContent = only('admin', 'editor', 'marketing')
/** Enquiries and demo requests. Changing or deleting one is for administrators. */
export const canReadEnquiries = only('admin', 'marketing')
/** Career enquiries. Changing or deleting one is for administrators. */
export const canReadCareers = only('admin', 'hr')

/** Administrators reach every account, everyone else only their own. */
export const isAdminOrSelf = ({ req }: Request) => isAdmin({ req }) || (req.user ? { id: { equals: req.user.id } } : false)
