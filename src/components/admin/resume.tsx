import { Button } from '@payloadcms/ui'
import type { TextFieldServerProps } from 'payload'

import { resumeRemoved } from '@/collections/resumeDownload'

/** In place of the resume's file name: a link to download it, until it is deleted. */
export function Resume({ id, data, payload }: Pick<TextFieldServerProps, 'id' | 'data' | 'payload'>) {
  const { resumeFilename, resumeExpiresAt } = data
  return (
    <div className="field-type">
      <div className="field-label">Resume</div>
      {!resumeFilename ? (
        <p>No resume was attached</p>
      ) : new Date(resumeExpiresAt) < new Date() ? (
        <p>{resumeRemoved}</p>
      ) : (
        <Button el="anchor" url={`${payload.config.routes.api}/career-enquiries/${id}/resume`} buttonStyle="secondary" margin={false}>
          Download {resumeFilename}
        </Button>
      )}
    </div>
  )
}
