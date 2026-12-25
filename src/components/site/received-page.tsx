import { PrimaryCta, SecondaryCta } from '@/components/ui/intellve-ui'

/** Where a visitor lands after a form is sent. Kept out of search engines and the sitemap. */
export function ReceivedPage({ title, children }: { title: string; children: string }) {
  return (
    <div className="page-grid py-20 lg:py-28">
      <h1 className="text-display">{title}</h1>
      <p className="mt-5 max-w-[52ch] text-body-lg text-pretty text-muted-foreground">{children}</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <PrimaryCta href="/">Go to Home</PrimaryCta>
        <SecondaryCta href="/contact">Contact Us</SecondaryCta>
      </div>
    </div>
  )
}
