import { del, get, put } from '@vercel/blob'
import { randomUUID } from 'crypto'

import { looksLikeResume } from '@/lib/resume-rules'

const mimeTypes = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}
const KEEP_DAYS = 365

type Kind = keyof typeof mimeTypes
export type Resume = { kind: Kind; filename: string; content: Buffer }

/** The names in a ZIP file's own list of contents. None if it isn't a ZIP. */
function zipNames(file: Buffer) {
  const names: string[] = []
  const end = file.lastIndexOf('PK\x05\x06', undefined, 'latin1')
  if (file.toString('latin1', 0, 4) !== 'PK\x03\x04' || end < 0 || end + 22 > file.length) return names
  let at = file.readUInt32LE(end + 16)
  for (let left = file.readUInt16LE(end + 10); left > 0 && at + 46 <= file.length && file.readUInt32LE(at) === 0x02014b50; left--) {
    const length = file.readUInt16LE(at + 28)
    names.push(file.toString('utf8', at + 46, at + 46 + length))
    at += 46 + length + file.readUInt16LE(at + 30) + file.readUInt16LE(at + 32)
  }
  return names
}

/** What a file is, going by its contents. */
function kindOf(file: Buffer): Kind | undefined {
  if (file.toString('latin1', 0, 5) === '%PDF-') return 'pdf'
  const names = zipNames(file)
  if (names.includes('[Content_Types].xml') && names.some((name) => /^word\/document\d*\.xml$/.test(name))) return 'docx'
}

/** The resume, if its size, name, stated type and contents all agree. Browsers without Word may not state a type. */
export async function readResume(file: File): Promise<Resume | undefined> {
  if (!looksLikeResume(file)) return
  const content = Buffer.from(await file.arrayBuffer())
  const kind = kindOf(content)
  if (!kind || !file.name.toLowerCase().endsWith(`.${kind}`) || !['', 'application/octet-stream', mimeTypes[kind]].includes(file.type)) return
  const name = file.name.slice(0, -kind.length - 1).replace(/[\p{C}\\/:*?"<>|]/gu, '').trim().slice(0, 100)
  return { kind, filename: `${name || 'resume'}.${kind}`, content }
}

/** Resumes have a private Blob store of their own. The site's other store is public, and a store is one or the other. */
function store() {
  const { RESUMES_READ_WRITE_TOKEN: token, RESUMES_STORE_ID: storeId } = process.env
  if (!token && !storeId) throw new Error('No private Blob store for resumes: see .env.example')
  return token ? { token } : { storeId }
}

/** Keeps a resume for a year, under a random name. Vercel then deletes it. */
export async function storeResume({ kind, filename, content }: Resume) {
  const { pathname, expiresAt } = await put(`resumes/${randomUUID()}.${kind}`, content, {
    access: 'private',
    ttlDays: KEEP_DAYS,
    contentType: mimeTypes[kind],
    ...store(),
  })
  return {
    resumeFilename: filename,
    resumePathname: pathname,
    resumeExpiresAt: (expiresAt ?? new Date(Date.now() + KEEP_DAYS * 86_400_000)).toISOString(),
  }
}

export const openResume = (pathname: string) => get(pathname, { access: 'private', ...store() })
export const deleteResume = (pathname: string) => del(pathname, store())
