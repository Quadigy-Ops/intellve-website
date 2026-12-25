import type { CollectionSlug, Endpoint, Where } from 'payload'
import { fieldAffectsData, mergeListSearchAndWhere } from 'payload/shared'

/** The "Export" button above a list. */
export const exportButton = '/components/admin/export-button#ExportButton'

const received = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Kolkata' })

// Visitors write these. Anything that starts like a formula, other than a phone number, is marked as text with a ', so
// opening the file in Excel or Google Sheets can't run it.
const cell = (value: unknown) => {
  const text = Array.isArray(value) ? value.join(', ') : typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value ?? '')
  const safe = /^\s*[=+\-@]/.test(text) && !/^\+[\d ]+$/.test(text) ? `'${text}` : text
  return `"${safe.replaceAll('"', '""')}"`
}

/**
 * GET /api/<slug>/export: the list as a spreadsheet, with the search and filters it was opened with. Only for people who
 * can read the list, and no copy is kept.
 */
export const exportCsv = (slug: CollectionSlug): Endpoint => ({
  path: '/export',
  method: 'get',
  handler: async (req) => {
    const { config } = req.payload.collections[slug]
    const { search, where } = req.query as { search?: string; where?: Where }
    const { docs } = await req.payload.find({
      collection: slug,
      where: mergeListSearchAndWhere({ collectionConfig: config, search: search ?? '', where }),
      sort: '-createdAt',
      depth: 0,
      pagination: false,
      overrideAccess: false,
      req,
    })
    const columns = config.fields.filter(fieldAffectsData).filter(({ name, hidden }) => !hidden && !['id', 'createdAt', 'updatedAt'].includes(name))
    const rows = [
      ['Received (IST)', ...columns.map(({ name, label }) => (typeof label === 'string' ? label : name))],
      ...docs.map((doc) => [received.format(new Date((doc as { createdAt: string }).createdAt)), ...columns.map(({ name }) => (doc as unknown as Record<string, unknown>)[name])]),
    ]
    // The mark at the start tells Excel the file is UTF-8.
    return new Response('\uFEFF' + rows.map((row) => row.map(cell).join(',')).join('\r\n'), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${slug}-${received.format(new Date()).slice(0, 10)}.csv"`,
        'Cache-Control': 'private, no-store',
      },
    })
  },
})
