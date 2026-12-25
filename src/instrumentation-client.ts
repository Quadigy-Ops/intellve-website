import { initBotId } from 'botid/client/core'

// Every page with a form. A form is sent to the page it is on, and `src/lib/bot-check.ts` takes one sent from a page missing
// here for a bot's: the visitor is thanked and nothing is saved. Add a page here before putting a form on it.
initBotId({
  protect: ['/contact', '/request-a-demo', '/partners', '/platform/integrations', '/platform/monitoringhub'].map((path) => ({
    path,
    method: 'POST',
    advancedOptions: { checkLevel: 'basic' },
  })),
})
