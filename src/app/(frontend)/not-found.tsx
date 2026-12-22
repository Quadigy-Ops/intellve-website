
import { DemoButton } from '@/components/site/cta'
import { SecondaryCta } from '@/components/ui/intellve-ui'

export default function NotFound() {
  return (
    <div className="page-grid py-24 lg:py-40">
      <h1 className="text-display">Page Not Found.</h1>
      <p className="mt-6 max-w-[55ch] text-body-lg text-muted-foreground">
        The address may be mistyped, or the page may have moved. Start from the home page, or see
        the sitemap.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <SecondaryCta href="/">Go to Home</SecondaryCta>
        <SecondaryCta href="/sitemap">View Sitemap</SecondaryCta>
        <DemoButton />
      </div>
    </div>
  )
}
