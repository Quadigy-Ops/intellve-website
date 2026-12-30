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
- `src/components/site/tag-manager.tsx` doesn't download Tag Manager until analytics or advertising is allowed. It then sends Consent Mode v2 defaults (`denied`), an update with the visitor's choice, and only then the container. Each tag there checks that choice before it runs.
- This is Google's "basic" consent mode. The "advanced" one loads the container for everybody and relies on tags reading the signals. Meta, LinkedIn, Clarity and Hotjar don't, so they rely on the consent check set on each tag in Tag Manager.
- Withdrawing reloads the page without the tools and deletes the cookies they left on this site. Cookies on their own domains are out of a website's reach.
- Preview sites and localhost never load Tag Manager or Cloudflare.
- `src/components/site/visit-count.tsx` loads Cloudflare Web Analytics for everyone. Don't add it to Tag Manager as well: visits would count twice. Its script was checked on 29 December 2026 and has no code for cookies or browser storage. The legal adviser should confirm that it may run without consent. If not, make it wait for `useConsent()?.analytics` and move it under Analytics in the privacy policy.

## Forms

`ConsentBox` is on all five forms, one purpose each, never ticked in advance. The server refuses a form without it. The notification email records what was agreed to and the date of the privacy policy. Change `privacyUpdated` in `src/lib/enquiries.ts` whenever the policy changes.

The database doesn't hold the consent in a field of its own yet: that needs a new column, and local and production share one database. Every record saved after this went live had the box ticked.

## Tag Manager (container GTM-KJCDSCQ7)

Version 21, published on 30 December 2026, gave each tag its consent check. **They are the only thing that keeps a refused tool from running once the container has loaded, so don't remove them.**

| Tag | Runs only with |
|---|---|
| Microsoft Clarity - Official, AUTO Hotjar Tracking Code | `analytics_storage` |
| Facebook Pixels Tag, Linkedin Pixel tag, Google tag - Ads | `ad_storage` |
| GA4 tag, Scroll depth | Google's built-in checks, and `ga-disable` in `tag-manager.tsx` |

Paused, because they repeat another tag: "Meta Pixel ID 3189981594630400" (it counted the first page of a visit twice), "LinkedinThank you", "Google Ads tag". Version 22 (same day) also paused four old Google Analytics events: "GA4 event tracking", "Contact Us Form" and "Demo page Request", which said nothing about the new site, and "Thank you page", which repeated `Lead_Thank_you`, the lead event used in GA4. Never go back to version 20 or earlier: those have no consent checks.

Still open: "LinkedIn insights tag" has been paused since before this site, with another ID (6005409; the active one is 6043665). The client should confirm which ID their Campaign Manager uses.

With analytics alone allowed, Google Analytics also sends a signal to google.com without advertising cookies, marked as "ads refused".

## A new tag

Give it a purpose, set its consent check in Tag Manager, name it in the privacy policy and in `purposes` in `cookie-consent.tsx`, and raise `version`.
