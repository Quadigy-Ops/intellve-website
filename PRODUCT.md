# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three roles at multi-site organisations, **weighted equally** (confirmed 2026-12-22):

- **Security Head:** "Which alerts are real, and who is responding?"
- **CFO / COO:** "What does monitoring cost us, and can we prove compliance?"
- **IT / Facilities Lead:** "What is offline right now, and will new systems work with what we own?"

Sectors: Banking & Financial Services; Manufacturing; Energy, Oil & Utilities; Transport & Infrastructure; Smart City & Real Estate; Warehousing & Logistics; Data Centres & Critical Facilities; Healthcare; Education; Hospitality & Retail.

Secondary: OEMs and technology partners, channel partners and distributors, system integrators and consultants.

## Product Purpose

Intellve builds Unified Operational Intelligence. Its platform, Intellve MonitoringHub, brings cameras, alarms, access control and sensors from any brand and every site into one place, so teams see what matters, act in time and can prove it.

The website succeeds when a visitor requests a demo. Partner applications and integration requests are secondary conversions.

## Positioning

- Sits above the systems a customer already runs: any brand, no rip-and-replace.
- More than a video management system: alarms, access events, device health, notifications and reporting across sites.
- Modular: separately licensed Hubs, from one to the full platform, with no software limit on sites or cameras.
- Evolved from Intellve ICCC, command-centre software delivered for smart cities and critical infrastructure.
- Built in India.

## Operating Context

Buyers evaluate against their own site count, installed brands and alert volume. Deployment is on-premises, private cloud, SaaS or hybrid, on Windows or Linux, in the browser with mobile access.

## Capabilities and Constraints

- Hubs: WatchHub, AlarmHub, ControlHub, BroadcastHub, VaultHub, InsightHub, PulseHub, AssetHub.
- **IntellveAI is "coming soon".** Do not describe it as shipping.
- Control commands work only on supported devices.
- Core pages are hand-coded; the Resources hub at `intellve.com/resources` runs on Payload CMS (see `CLAUDE.md`).

## Brand Commitments

- Company: Intellve Solutions. Tagline on the logo: "Intelligence Around You".
- Logo: minimum digital width 150px, clear space around it, no effects, rotation, blur or altered proportions.
- Terms: "Unified Operational Intelligence", "MonitoringHub", "Hub", "no rip-and-replace".
- Primary call to action: "Request a Demo".
- British/Indian English spelling, as in the copy drafts.
- Visual system: see `DESIGN.md`.

## Evidence on Hand

Sources for claims: `docs/client-brief/MonitoringHub Brochure 2026.pdf` (official contact details and product specs) and the copy drafts in `docs/client-brief/content/`. Do not add numbers, customers or capabilities that are not in them.

- 600,000+ devices, 20,000+ sites, 70+ enterprise customers, 120+ integrations, 10+ years.
- NBFC, 3,500+ branches: alert response 1 hour to 60 seconds; 200,000 daily events to 2,000 actionable; insurance premiums down 40%; savings around ₹100 crore; five security systems to one.
- Bisleri: 16 plants, 400 cameras. Lighthouse Learning: 20+ campuses, 5,000+ cameras. A 75,000-camera railway network (RDSO-approved platform).
- Named customers: Kotak, IndianOil, Vedanta, ITC, Bisleri, Dholera Smart City, Manappuram Finance. Keep cleared names away from the anonymised NBFC case study.
- ICCC experience: Varanasi Smart City (completed August 2020; 13 systems plus data analytics; population 1.2 million), Thane Safe City, Aligarh and Dholera Smart City, Indian Railways (RDSO inspected the platform in July 2023 and approved it; the client holds the documents) and MRPL. Varanasi is the featured project, never the only one.
- Certifications: ISO 9001:2015, ISO 27001, CMMI ML3, STQC, OWASP, RDSO.
- Contact details live in one place: `src/lib/site-config.ts`.
- Downloadable brochure: `public/downloads/`.
- Certification marks: official files in `public/brand/certifications/`.
- Assets: logos in `public/brand/`; current-site screenshots in `docs/client-brief/existing-work/`.

- Integration brand logos: `public/brand/integrations/`. No files yet for Hikvision, CP Plus, Ajax and the other typeset brands.

**No real product screenshots.** MonitoringHub does not want them on the site (client decision, 23 December 2026). Interface-like visuals are creative illustrations and must say so, without implying they resemble the product.

Customer testimonials: two videos in the client's YouTube playlist "Customer Testimonials" (Lighthouse Learning in English, RailTel mostly in Hindi), kept in `src/content/testimonials.ts`.

Not on hand: customer logo files, case-study documents, compatibility sheet. Leader and advisor bios come from the current site's About page (`src/content/about.ts`); their portraits are the client's own photos.

## Product Principles

1. Lead with the customer's existing estate: what they own keeps working.
2. State a result with its context (who, how many sites), never a bare superlative.
3. Speak to all three roles; no page assumes only a security reader.
4. Claim only what is in the copy, and mark what is not yet available.
5. Every page ends in a clear next step.

## Accessibility & Inclusion

WCAG 2.1 AA. Keyboard navigable, visible focus, reduced motion honoured, responsive from 320px: a phone set to a larger display size, or Chrome zoomed in, gives a page only that much.

## Product Specs (brochure 2026)

- Nine Hubs: the eight above plus IntellveAI (coming soon). Each is licensed separately.
- Systems: video/VMS, access control, intrusion, fire alarm, sensors/IoT, RTUs, video analytics, BMS/SCADA.
- H.264/H.265 in the browser; browser and mobile apps; PDF and CSV reports; email, SMS and WhatsApp.
- On-premises, private cloud, SaaS or hybrid; Windows and Linux.
- Configurable hierarchy, role-based access, device access groups, immutable audit logs.

## Decisions

- 2026-12-22: `/request-a-demo` is its own page, separate from `/contact`.
- 2026-12-22: no standalone IntellveAI page yet. Feature it with a "Coming soon" badge on the home and MonitoringHub pages.
- 2026-12-22: Contact, partner and integration forms save to one Payload collection, `enquiries`; demo requests stay in `demo-requests`.
- 2026-12-23: The official phone number is +91 91360 55712. The one in the Contact draft (+91 91850 59712) is out of date.
- 2026-12-23: Fire panels only send events. No page offers to arm, disarm or control one, whatever the brochure and ControlHub draft say.
- 2026-12-23: On Hub, industry and role pages, "Open by design" (open standards, documented REST API) replaces the drafts' "Certified" item, which repeated the certification logos below it. No approved source mentions failover or high availability, so neither is claimed.
- 2026-12-22: Why Intellve stays out of navigation until the client sends content.
- 2026-12-24: About Us is built from the current site's About page, at `/about`, with Leadership (`/about#leaders`) under About in the navbar. Its copy is about the company: Intellve is the subject, and MonitoringHub is named once.
- 2026-12-24: "See Partner Integrations at Work." on Partners is not for videos. The draft's "Watch the video" links are dropped, not pending.
- 2026-12-24: Partners' videos have their own section on Partners, "Hear It From Our Partners.", with all eight from the client's YouTube playlist "The Intellve Partner Ecosystem". Names and titles follow the captions in the videos. The line about each video is ours, written from what the person says. They play by themselves, muted, when they come into view, one after another in order of company name.

- 2026-12-23: Every form also emails the team through Resend, after it is saved. Careers goes to hr@intellve.com, the rest to info@intellve.com and 2020imaging2014@gmail.com, with the agency on BCC while the forms are tested (`src/lib/enquiry-email.ts`).
- 2026-12-25: What the site says about the DPDP Act and personal data follows the client's note for customers, "MonitoringHub 4 and your data" (December 2026, https://drive.google.com/file/d/1WOuT5bYOQPsDjuhurqwNj-kkL6gFOm07/view). Its privacy roadmap is planned, not built, so the site claims none of it: encryption at rest, single sign-on and multi-factor login, a log of every view, automatic purge and legal hold, watermarked exports, consent APIs. The Act's main duties apply from "May 2027": sources differ by a day on the date.
- 2026-12-25: "Hear It From Our Partners." comes third on Partners, straight after "Three Ways to Partner.": visitors find their kind of partner, hear from companies like theirs, then read the steps.
- 2026-12-25: "See Partner Integrations at Work." on Partners shows Luxriot and Gallagher only. Ajax is out of this section but stays in the brand lists. The two are separate integrations with MonitoringHub, not a joint one: Luxriot's slides never mention Gallagher, and Gallagher's name Luxriot only as an example of a site's video system. The facts and headings follow the client's partner slides, October 2026: Luxriot (https://drive.google.com/file/d/1Q18taAR761h8TMSNeS-tUNNE2v6Dg1ZL/view) and Gallagher (https://drive.google.com/file/d/1v0CInp233m67VTcgAuC0jcZqWGn4pKF7/view). The sample figures in their dashboards are marked illustrative, so none is used.
- 2026-12-25: Customers' videos are on Home ("Hear It From Our Customers.", just before "Results You Can Measure.") and beside the story they support: Lighthouse Learning on Education and PulseHub. Not on About, which introduces Intellve's own people. They wait for a click, so Home stays fast. RailTel is on Home only, and its card says the video is mostly in Hindi.

## Open Decisions

- **[VERIFY WITH CLIENT]** Modbus, BACnet and OSDP support. No client document confirms them, so pages list ONVIF, RTSP, SIA and REST API only. OSDP still labels the sample access console in the homepage 4-step section (`src/components/home/response-preview.tsx`).
- **File to supply:** compatibility sheet (Integrations). Its button is left off until then.
- Copy not yet supplied for Why Intellve and Resources.
- **[VERIFY WITH CLIENT]** The Gallagher video on Partners shows a real MonitoringHub screen and says AI prioritises alarms, while the site shows no product screens and calls IntellveAI "Coming soon".
- **[VERIFY WITH CLIENT]** RailTel's video, on Home since 25 December 2026: RailTel's agreement to be named, both speakers' job titles, English subtitles, and how their figures (about 1,300 stations, 30,000 devices) relate to our "75,000-camera railway network". They use Intellve ICCC and had seen a demo of MonitoringHub.
- **[VERIFY WITH CLIENT]** Arshwinder Singh's quote and Lighthouse Learning's agreement to appear on the website. The quote comes from YouTube's automatic captions, so someone should listen to it at 2:08. He also talks about MonitoringHub 4 as upcoming.
- **[VERIFY WITH CLIENT]** The logos of Allied Digital, Capital Softs, eTransit and Mivanta on Partners come from those companies' own websites. The client has not supplied or approved them.
- **[VERIFY WITH CLIENT]** The "Your Recordings Stay Where They Are." section and the two DPDP answers on MonitoringHub, plus the one on IT / Facilities Lead and the two mentions on Home. The client's legal adviser should read them.
- **File to supply:** corrected subtitles for the eight partner videos. YouTube's automatic ones write Intellve as "Intel".
- **[VERIFY WITH CLIENT]** The leaders and advisors on `/about`: titles and years of experience are as published on the current site. New portraits of eight people arrived in December 2026. Rajeev Chaudhari and Santosh Pillai still have their older, smaller pictures until the client sends new ones.
- **[VERIFY WITH CLIENT]** Shakti K. Leekha on `/about`, added 25 December 2026: the title "Advisor" is ours, because LinkedIn hides the title from visitors. The biography is from public pages (sources in `src/content/about.ts`), so Shakti should approve it.
- Whether customers named only in the design mockup (SBI, ICICI Bank, HDFC Bank, NHAI, DRDO, GMR) may be published. MRPL is cleared (23 December 2026).
- **[VERIFY WITH CLIENT]** Whether the unnamed 15 million-tonne refinery with the 23 km perimeter is MRPL. Until then its figures are not tied to the name.
