import { checkBotId } from 'botid/server'

/**
 * Vercel BotID, at its free Basic level. The pages it covers are in `src/instrumentation-client.ts`. If the check itself
 * fails, the form goes through: the honeypot is still there, and a lost enquiry costs more than some spam.
 */
export async function isBot() {
  try {
    return (await checkBotId({ advancedOptions: { checkLevel: 'basic' } })).isBot
  } catch (error) {
    console.error('BotID could not check a form', error)
    return false
  }
}
