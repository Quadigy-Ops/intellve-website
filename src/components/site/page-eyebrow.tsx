import { cn } from '@/lib/utils'
import { pageEyebrow } from '@/seo/faqs'
import type { SeoPath } from '@/seo/metadata'

/** The page's category, above its H1. Not a heading. Pages without one in `src/seo/pages.json` show nothing. */
export function PageEyebrow({ path, className }: { path: SeoPath; className?: string }) {
  const text = pageEyebrow(path)
  return text && <p className={cn('font-heading text-eyebrow text-primary uppercase', className)}>{text}</p>
}
