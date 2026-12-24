# Route map (approved 2026-12-22)

Source: `client-brief/final_Intellve_Sitemap_Tree.pdf`. 44 pages: **37 core** (hand-coded) and **7 Resources** (Payload). 29 core pages have copy.

Deferred (not built, not in navigation): IntellveAI page, Why Intellve.

Status: ✅ copy in `client-brief/content/` · ⛔ no copy yet

All core routes live under `src/app/(frontend)/`.

## Home and Platform (13)

| # | Page | Route | Copy |
|---|---|---|---|
| 1 | Home | `/` | ✅ |
| 2 | MonitoringHub | `/platform/monitoringhub` | ✅ |
| 3 | WatchHub | `/platform/watchhub` | ✅ |
| 4 | AlarmHub | `/platform/alarmhub` | ✅ |
| 5 | ControlHub | `/platform/controlhub` | ✅ |
| 6 | BroadcastHub | `/platform/broadcasthub` | ✅ |
| 7 | VaultHub | `/platform/vaulthub` | ✅ |
| 8 | InsightHub | `/platform/insighthub` | ✅ |
| 9 | PulseHub | `/platform/pulsehub` | ✅ |
| 10 | AssetHub | `/platform/assethub` | ✅ |
| 11 | IntellveAI | `/platform/intellveai` | Deferred |
| 12 | Integrations | `/platform/integrations` | ✅ |
| 13 | Intellve ICCC | `/platform/intellve-iccc` | ✅ |

Integrations anchors: `#cctv-vms`, `#access-control`, `#fire-alarm`, `#intrusion-detection`, `#rtu-sensors`. The copy also has Video Analytics and Notifications categories.

## Solutions (15)

| # | Page | Route | Copy |
|---|---|---|---|
| 14 | By Industry | `/solutions/industries` | ✅ |
| 15 | Banking & Financial Services | `/solutions/industries/banking-financial-services` | ✅ |
| 16 | Manufacturing | `/solutions/industries/manufacturing` | ✅ |
| 17 | Energy, Oil & Utilities | `/solutions/industries/energy-oil-utilities` | ✅ |
| 18 | Transport & Infrastructure | `/solutions/industries/transport-infrastructure` | ✅ |
| 19 | Smart City & Real Estate | `/solutions/industries/smart-city-real-estate` | ✅ |
| 20 | Data Centres & Critical Facilities | `/solutions/industries/data-centres` | ✅ |
| 21 | Warehousing & Logistics | `/solutions/industries/warehousing-logistics` | ✅ |
| 22 | Healthcare | `/solutions/industries/healthcare` | ✅ |
| 23 | Education | `/solutions/industries/education` | ✅ |
| 24 | Hospitality & Retail | `/solutions/industries/hospitality-retail` | ✅ |
| 25 | By Role | `/solutions/roles` | ✅ (use `Roles_Overview…v2`) |
| 26 | Security Head | `/solutions/roles/security-head` | ✅ |
| 27 | CFO / COO | `/solutions/roles/cfo-coo` | ✅ |
| 28 | IT / Facilities Lead | `/solutions/roles/it-facilities-lead` | ✅ |

## Partners, Why, Company, conversion, footer (9)

| # | Page | Route | Copy |
|---|---|---|---|
| 29 | Partners | `/partners` | ✅ |
| 30 | Why Intellve (`#clients`, `#certifications`) | `/why-intellve` | Deferred |
| 31 | About Us (`#leaders`; `#careers` not built) | `/about` | ✅ From the current site's About page |
| 32 | Contact Us | `/contact` | ✅ |
| 33 | Request a Demo | `/request-a-demo` | ✅ (Contact draft) |
| 34 | Privacy Policy | `/privacy-policy` | ✅ Drafted from what the site collects, needs legal review |
| 35 | Terms & Conditions | `/terms` | ✅ Drafted, needs legal review |
| 36 | HTML Sitemap | `/sitemap` | Generated from routes |
| 37 | 404 | `not-found` | ⛔ (short, can be drafted) |

## Resources (7, Payload)

| # | Page | Route |
|---|---|---|
| 38 | Resources | `/resources` |
| 39 | Blog | `/resources/blog` |
| 40 | Case Studies | `/resources/case-studies` |
| 41 | Whitepapers & Downloads | `/resources/whitepapers` |
| 42 | Videos | `/resources/videos` |
| 43 | Documentation | `/resources/documentation` |
| 44 | News & Media | `/resources/news` |

Each listing also needs a detail template at `…/[slug]` (not counted in the 44) and Payload collections that do not exist yet.

## Navigation

Platform · Industries · Roles · About · Resources · Partners · Contact Us · **Request a Demo**. Why Intellve joins when its page is built. Platform, Industries, Roles and About are menus; About holds About Intellve (`/about`) and Leadership (`/about#leaders`). `/platform` and `/solutions` redirect to `/platform/monitoringhub` and `/solutions/industries`.

## Build shape

One template each for Hubs (8), industries (10) and roles (3), fed by typed content files in the repo, so 21 pages come from three layouts. Also `app/sitemap.ts` and `robots.ts`.

## Redirects

`/monitoringhub` → `/platform/monitoringhub` and `/about-intellve` → `/about` (301, `next.config.ts`). The other current WordPress URLs still need a crawl of the live site before launch.
