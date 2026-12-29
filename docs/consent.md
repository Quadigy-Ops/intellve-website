# Consent: how it works, and what Tag Manager needs

Built for India's Digital Personal Data Protection Act, 2023. This describes the code; it is not legal advice.

## On the site

| Purpose | Tools | Without consent |
|---|---|---|
| Necessary (locked on) | The saved cookie choice, the page that led to a form, the bot check on forms | Always runs |
| Visit counts | Cloudflare Web Analytics | Always runs: no cookies, nothing stored in the browser |
| Analytics | Google Analytics, Clarity, Hotjar | Not loaded |
| Advertising | Google Ads, Meta, LinkedIn | Not loaded |
| YouTube videos | Players that start by themselves | A video loads only when Play is pressed |

- The choice is kept in the visitor's browser (`intellve:consent` in local storage) for a year: `src/lib/consent.ts`. Raise `version` there when a purpose or tool is added, and everyone is asked again.
- `src/components/site/tag-manager.tsx` doesn't download Tag Manager until analytics or advertising is allowed. It then sends Consent Mode v2 defaults (`denied`), an update with the visitor's choice, a block list for the purpose they refused, and only then the container.
- This is Google's "basic" consent mode. The "advanced" one loads the container for everybody and relies on tags reading the signals. Meta, LinkedIn, Clarity and Hotjar don't, so they would run without consent.
- Withdrawing reloads the page without the tools and deletes the cookies they left on this site. Cookies on their own domains are out of a website's reach.
- Preview sites and localhost never load Tag Manager or Cloudflare.
- `src/components/site/visit-count.tsx` loads Cloudflare Web Analytics for everyone. Don't add it to Tag Manager as well: visits would count twice. Its script was checked on 29 December 2026 and has no code for cookies or browser storage. The legal adviser should confirm that it may run without consent. If not, make it wait for `useConsent()?.analytics` and move it under Analytics in the privacy policy.

## Forms

`ConsentBox` is on all five forms, one purpose each, never ticked in advance. The server refuses a form without it. The notification email records what was agreed to and the date of the privacy policy. Change `privacyUpdated` in `src/lib/enquiries.ts` whenever the policy changes.

The database doesn't hold the consent in a field of its own yet: that needs a new column, and local and production share one database. Every record saved after this went live had the box ticked.

## To do in Tag Manager (container GTM-KJCDSCQ7)

As of 26 December 2026 no tag there has a consent setting. The code covers for this, coarsely: Custom HTML holds both Clarity and a Meta tag, so neither runs unless both purposes are allowed, and Meta's own template also needs Custom HTML.

1. Set **Additional consent checks** on each tag: `analytics_storage` for Clarity and Hotjar; `ad_storage` for Meta and LinkedIn.
2. After that, `blocked` in `tag-manager.tsx` can be removed, and Clarity will run for visitors who allow analytics only.
3. Meta and LinkedIn each appear twice (a template and a second tag). Check for double counting.
4. "Contact Us Form" listens for `/contact-us/`, the old website's address. The page is now `/contact`.

With analytics alone allowed, Google Analytics also sends Google's advertising servers a signal without cookies, marked as "ads refused". It comes from the property's link to Google Ads, not from this code.

## A new tag

Give it a purpose, set its consent check in Tag Manager, name it in the privacy policy and in `purposes` in `cookie-consent.tsx`, and raise `version`.
