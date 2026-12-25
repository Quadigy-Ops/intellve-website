import { Plus } from 'lucide-react'

import { pageFaqs } from '@/seo/faqs'
import type { SeoPath } from '@/seo/metadata'

/** One title on every page. The words live in `src/seo/pages.json`, which also feeds the page's schema. Native disclosures: they work without JavaScript, and the answers stay searchable in the page. */
export function Faqs({ path }: { path: SeoPath }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <h2 className="text-h2">Quick Answers.</h2>
      <div>
        {pageFaqs(path).map(({ q: question, a: answer }, index) => (
          <details key={question} name="faq" open={index === 0} className="group border-t border-border last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-lg leading-snug font-semibold transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
              {question}
              <Plus
                aria-hidden
                className="size-5 shrink-0 text-primary transition-transform duration-300 ease-out group-open:rotate-45 motion-reduce:transition-none"
              />
            </summary>
            <p className="max-w-[70ch] pb-6 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
