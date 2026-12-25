'use client'

import { Button, useConfig, useListQuery } from '@payloadcms/ui'
import { useSearchParams } from 'next/navigation'

/** Downloads the list as it is searched and filtered now, every page of it. See `src/collections/exportCsv.ts`. */
export function ExportButton() {
  const { config } = useConfig()
  const { collectionSlug, data } = useListQuery()
  const filters = useSearchParams()
  if (!data?.totalDocs) return null
  return (
    <Button el="anchor" url={`${config.routes.api}/${collectionSlug}/export?${filters}`} buttonStyle="secondary" size="small" margin={false}>
      Export {data.totalDocs} to CSV
    </Button>
  )
}
