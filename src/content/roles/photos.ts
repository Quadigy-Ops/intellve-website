import type { RoleSlug } from '.'

/** The client's role portraits, full size. `position` keeps each head in frame. */
export const photos: Record<RoleSlug, { src: string; position: string }> = {
  'security-head': { src: '/home/Security%20Head.webp', position: 'object-[50%_18%]' },
  'cfo-coo': { src: '/home/COO_CFO.webp', position: 'object-[40%_15%]' },
  'it-facilities-lead': { src: '/home/IT%20lead.webp', position: 'object-[50%_12%]' },
}

/** A job the manufacturing page names that has no role page of its own. */
export const plantHeadPhoto = { src: '/home/Manufacturing%20Plant%20Safety%20Head.webp', position: 'object-[40%_12%]' }
