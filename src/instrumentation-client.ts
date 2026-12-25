import { initBotId } from 'botid/client/core'

import { rememberPage } from '@/lib/tracking'

// Every page with a form. A form is sent to the page it is on, and `src/lib/bot-check.ts` takes one sent from a page missing
// here for a bot's: the visitor is thanked and nothing is saved. Add a page here before putting a form on it.
initBotId({
  protect: ['/contact', '/request-a-demo', '/partners', '/platform/integrations', '/platform/monitoringhub'].map((path) => ({
    path,
    method: 'POST',
    advancedOptions: { checkLevel: 'basic' },
  })),
})

/** Next calls this as a visitor leaves for another page, whichever link they pressed: a button, the menu, the footer or a search result. */
export const onRouterTransitionStart = (href: string) => rememberPage(href)
