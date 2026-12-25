import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { CareerEnquiries } from './collections/CareerEnquiries'
import { DemoRequests } from './collections/DemoRequests'
import { Enquiries } from './collections/Enquiries'
import { Media } from './collections/Media'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  // The folder `src/app/(payload)/cms` has to have the same name. `robots.ts` lists it too.
  routes: { admin: '/cms' },
  admin: {
    user: Users.slug,
    components: {
      graphics: {
        Logo: '/components/admin/brand#AdminLogo',
        Icon: '/components/admin/brand#AdminIcon',
      },
    },
    meta: {
      // None of Payload's own icons, so the browser tab shows `src/app/favicon.ico`.
      icons: [],
      // No preview picture for shared admin links. Payload 3.97 crashes drawing it when `Icon` is our own.
      defaultOGImageType: 'off',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, DemoRequests, Enquiries, CareerEnquiries],
  // Without a key Payload only logs emails, so the site still runs locally. Who gets each form: src/lib/enquiry-email.ts
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: process.env.RESEND_API_KEY,
        defaultFromName: 'Intellve website',
        defaultFromAddress: process.env.EMAIL_FROM || 'website@intellve.com',
      })
    : undefined,
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
  plugins: [
    // Resources media (PDFs, images, downloads) is stored in Vercel Blob.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
})
