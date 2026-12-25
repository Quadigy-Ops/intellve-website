import type { Endpoint } from 'payload'

import { openResume } from '@/lib/resume'

export const resumeRemoved = 'Resume removed after 365 days'

/** GET /api/career-enquiries/<id>/resume: the file, for people who can read the application. It has no public address. */
export const resumeDownload: Endpoint = {
  path: '/:id/resume',
  method: 'get',
  handler: async (req) => {
    const { resumeFilename, resumePathname, resumeExpiresAt } = await req.payload.findByID({
      collection: 'career-enquiries',
      id: String(req.routeParams?.id),
      showHiddenFields: true,
      overrideAccess: false,
      req,
    })
    if (!resumeFilename || !resumePathname) return new Response('No resume was attached', { status: 404 })
    const expired = resumeExpiresAt && new Date(resumeExpiresAt) < new Date()
    const file = expired ? null : await openResume(resumePathname)
    if (file?.statusCode !== 200) return new Response(resumeRemoved, { status: 410 })
    return new Response(file.stream, {
      headers: {
        'Content-Type': file.blob.contentType,
        'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(resumeFilename).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)}`,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'private, no-store',
      },
    })
  },
}
