import Link from 'next/link'

import { DemoButton } from '@/components/site/cta'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-site px-4 py-24 lg:py-40">
      <h1 className="text-display">Page Not Found.</h1>
      <p className="mt-6 max-w-[55ch] text-body-lg text-muted-foreground">
        The address may be mistyped, or the page may have moved. Start from the home page, or see
        the sitemap.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button asChild variant="quiet" size="pill">
          <Link href="/">Go to Home</Link>
        </Button>
        <Button asChild variant="quiet" size="pill">
          <Link href="/sitemap">View Sitemap</Link>
        </Button>
        <DemoButton />
      </div>
    </div>
  )
}
