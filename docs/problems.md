# Problems and release-gate register

| ID | Severity | Finding | Current handling | Remaining gate |
|---|---|---|---|---|
| KFC-001 | P2 | The brief's repo name differs from the accessible repo | Work is in `PerezChris99/kfc-uganda-website`, connected to Netlify project `kfc-uganda-web`. | Confirm whether the repository slug must be renamed later. |
| KFC-002 | P2 | Licensed KFC display/body typefaces were not supplied | Barlow Condensed + Source Sans 3 are used consistently instead of Inter. | Obtain/approve Kentucky Fried Serif and Sans files if required. |
| KFC-003 | P2 | Approved KFC hero video was not supplied | Hero uses a four-image, poster-first slideshow; no video is fetched. | Obtain approved MP4/H.264 (optional WebM) and verify licence before adding video. |
| KFC-004 | P1 | No live POS/menu API | 23 public-reference product records are in data; they are not a live branch catalogue. | Franchise to confirm SKUs, exact contents, modifiers, stock and current prices. |
| KFC-005 | P0 | Most catalogue products have no matching approved image | All 95 catalogue records remain available; 68 have distinct image URLs and 27 use an explicit photo-pending treatment. Image reuse approval remains unconfirmed. | Obtain exact-match, high-resolution, approved photos for the remaining products. |
| KFC-006 | P0 | KFC Global/Tictuk/TortoisePath image and logo reuse rights are not confirmed | Official KFC Global assets are sourced from the official Brand Assets page; customer story copy no longer includes internal rights notes. Legal & Brand Notice contains approval requirements. | Obtain written KFC/Yum/franchise permission for the site's proposed use and any third-party images. |
| KFC-007 | P1 | Full nutrition and allergen matrix is not available | The site does not fabricate these values. | Franchise to supply approved ingredient, allergen and nutrition data. |
| KFC-008 | P0 | Orders, delivery quotes, payments, authentication and rewards are not connected | Checkout and Account remain demonstrations; no transaction is sent and no credentials are collected. | Approved production API contracts, credentials, security/privacy review and end-to-end tests. |
| KFC-009 | P0 | Luganda is not fully translated | Page-aware `/lg/*` route scaffold and locale switching are present; only a small navigation dictionary exists. | Professional Luganda translation, full key extraction, pseudo-localisation, and native-speaker sign-off in context. Do not market as complete. |
| KFC-010 | P1 | Netlify production and preview deployment states need to be kept distinct | The production branch is intentionally unchanged while the current redesign is developed on `perez`. | Complete PR review, full runtime checks and explicit approval before merging. |
| KFC-011 | P1 | Automated and manual browser audits remain outstanding | The latest redesign is undergoing current validation; prior green checks predate these changes. | Run ESLint, Stylelint, Vitest, Playwright, axe, Lighthouse, device tests and manual screen-reader checks. |
| KFC-012 | P1 | Public branch directory is not a franchise master | Working directory contains 28 public records; 22 have map coordinates, six are unpinned. Some pins are approximations. A 28-branch figure is attributed to reporting dated 6 Nov 2026. | Franchise to confirm current official total, complete master directory, hours, phones and exact entrance coordinates. |
| KFC-013 | P1 | Map/routing services are preview endpoints | Leaflet, OpenStreetMap, Nominatim and OSRM are implemented with attribution and text directory fallback. | Choose a contracted or self-hosted map, geocoder and routing service for production. |
| KFC-014 | P1 | Delivery coverage, fees, minimums and ETA are unavailable | One notice band explains that delivery terms require the live ordering service; repeated disclaimers were removed from branch cards. | Connect and validate the official branch-aware delivery quote service. |
| KFC-015 | P1 | Light/dark theme has not been visually certified | System/Light/Dark control, persistence, cross-tab sync, pre-paint restore, semantic theme layer, logo treatment and dark map tile treatment exist. | Test all routes, cards, logo, modal/controls, form states and contrast in both themes at 320–1440px. |
| KFC-016 | P1 | Theme token migration is incomplete | `theme-system.css` adds semantic light/dark values and major component overrides; existing legacy styles still contain literals and duplicate tokens. | Consolidate all colour literals in token files and add a real lint gate before claiming token-only styling. |
| KFC-017 | P1 | Directions experience is an inline nearest-branch panel rather than a dedicated portalled modal | Geolocation denial, unavailable, timeout and insecure-context errors render visibly inline; current UI has no hidden modal. | If a modal/popup is approved, implement portal, focus trap/return, Escape, scroll lock and z-index token tests. |
| KFC-018 | P1 | Mobile dock and fixed basket interactions need runtime verification | The mobile navigation has been moved into normal page flow; the More sheet remains an explicitly activated dialog. | Test 320/375/430 widths, orientation, keyboard, safe areas and sheet state on real devices. |
| KFC-019 | P2 | The offers page does not have 6–8 verified current promos | It shows five evergreen menu reference highlights, no fabricated discounts, no countdown and no false scarcity. | Add campaigns only when official source URL, start/end date, terms and image rights are verified. |
| KFC-020 | P2 | Rewards programme terms for Uganda are unknown | Account page uses clearly illustrative levels and a non-live catalog; there are no balances, points or Uganda earn rates. | KFC Uganda to confirm programme eligibility, rewards, tiers, earn/redeem/expiry terms and APIs. |
| KFC-021 | P1 | Production SEO/indexability needed correction | Netlify production environment is configured indexable; previews are noindex. Sitemap/robots use Netlify hostname; route metadata is page-aware and social images are omitted where there is no distinct page image. | Verify production response headers, robots, sitemap, canonical and hreflang on actual published routes after release. |
| KFC-022 | P1 | `/rewards` previously did not resolve | Netlify 301 redirect and client-side redirect now send `/rewards` to `/account`; nav is named Account. | Test direct navigation and deep-link refresh on published production and preview. |
| KFC-023 | P1 | Homepage and menu taxonomies previously diverged | Both use Buckets, Streetwise, Chicken Pieces, Box Meals, Burgers, Wings, Snacks and Drinks. | Browser-test rail selection and category filtering at all breakpoints. |
| KFC-024 | P1 | Burger/meal and lunchbox price records previously conflicted | Separate records now exist: Colonel Burger USh20,000 / Colonel Burger Meal USh27,000; Chicken Lunch Box USh37,000 / Lunchbox 2pc USh26,000. | Verify all amounts, contents and branch price variance with current POS source. |
| KFC-025 | P2 | Product photography format/coverage remains partial | Hero/offer Sanity assets use AVIF/WebP srcsets; Tictuk/local restaurant images have explicit dimensions but no complete locally hosted optimized variants. | Obtain approved originals and create complete AVIF/WebP/responsive image pipeline; measure image bytes and LCP/CLS. |
| KFC-026 | P2 | Story page had internal image-permission notes | Customer-facing notes were removed; rights guidance lives under Legal & Brand Notice. Story includes the 1952 franchise and 10 Dec 2013 Uganda opening. | Validate every story claim, source, asset and final editorial image set with franchise counsel/brand. |
| KFC-027 | P2 | Story imagery count is below the 5–6-image target | Four distinct story photos/brand visuals are currently available without reusing the homepage hero. | Supply 1–2 additional licensed, chapter-matched archival/Uganda images. |
| KFC-028 | P2 | Netlify deploy preview is not the production release | The current redesign is being validated on `perez`; `main` and production are intentionally unchanged until current gates pass. | Approve the PR only after all release gates pass, then merge and verify production. |
| KFC-029 | P1 | Package manager lockfile is not committed | Versions and Node version are constrained; Netlify build successfully installed dependencies through Bun in the current build environment. | Agree on npm or Bun; commit exactly one lockfile and verify reproducible clean install. |
| KFC-030 | P1 | Performance and accessibility metrics are unmeasured | Slideshow is pauseable, reduced-motion/data-saving-aware; no WebGL is used. | Run Lighthouse/CrUX where applicable, axe, keyboard, screen-reader, mobile network and real-device tests. |
| KFC-031 | P1 | Latest validation run is in progress; earlier runs failed at ESLint before subsequent gates could run. | Correct the current branch findings, then rerun all workflow steps and review preview. |


## Current design implementation — 29 December 2026

This section supersedes earlier release rows that refer to the pre-redesign layout or the older one-page menu.

| Area | Current implementation | Remaining acceptance evidence |
|---|---|---|
| Menu pagination | 12 products per page; 95 records produce eight pages (seven pages of 12, final page of 11); price order is preserved across pages. | Full Playwright run and static no-JavaScript verifier on the latest commit. |
| Static catalogue | Generated English and partial Luganda page routes include working numbered links, metadata and every product exactly once. | Build and generated-output verification. |
| Interior page layout | Page titles and short intros are centred; home page retains its editorial composition. | Review all routes and localized routes at 320–1440px. |
| Mobile header | KFC lockup and Uganda label retain their hierarchy; language and theme controls compact at narrow widths. | Playwright box-overlap checks and real Safari/Chrome review. |
| Mobile menu filters | Filter toolbar is non-sticky and remains in document flow. | Verify scrolling and filter operation on real devices. |
| Mobile navigation | Five-item row is placed in normal page flow below the header; More dialog only opens on explicit activation. | Verify focus, escape, scroll and safe-area behavior on real devices. |
| Rewards page | Compact, centred introductory panel with a one-line title; no fixed mobile join overlay. | Visual review and responsive tests. |
| Story page | Reduced top whitespace and shorter original Corbin opening copy. | Historical fact/asset rights review remains separate. |

The 95-record menu has 68 image URLs and 27 photo-pending entries. Image provenance and reuse rights remain a separate blocker; technical image availability is not a licence.

## Release decision

The redesign is being prepared on the existing perez branch. Do not merge to main until the latest branch's lint, unit, build, static-catalogue and Playwright checks pass and the Netlify preview is reviewed. The project remains an independent concept and not an authorised KFC Uganda ordering service.
