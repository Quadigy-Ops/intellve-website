import type { PayloadRequest } from 'payload'

type Request = { req: PayloadRequest }

// Two roles, set in `Users.ts`. Content collections need nothing from here: Payload's own rule lets anyone signed in edit them.
// Anything with people's details in it, such as enquiries, is for administrators.
export const isAdmin = ({ req }: Request) => req.user?.role === 'admin'

/** Administrators reach every account, everyone else only their own. */
export const isAdminOrSelf = ({ req }: Request) => isAdmin({ req }) || (req.user ? { id: { equals: req.user.id } } : false)
